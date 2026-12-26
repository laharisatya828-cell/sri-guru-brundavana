import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const origin = process.env.BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
})
const page = await browser.newPage({ baseURL: origin, reducedMotion: 'reduce' })
const problems = []
page.on('pageerror', (e) => problems.push(e.message))
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().includes('missing')) problems.push(r.status() + ' ' + r.url())
})
page.setDefaultTimeout(15000)
const visit = async (route) => {
  await page.goto(route)
  await page.waitForLoadState('load')
  await page.evaluate(() => document.fonts.ready)
}
const resize = async (width) => {
  await page.setViewportSize({ width, height: 860 })
  await page.evaluate(() => document.fonts.ready)
}
try {
  const xml = await (await page.request.get('/sitemap.xml')).text()
  const routes = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname)
  assert.equal(routes.length, 24)
  const links = new Set()
  for (const path of routes) {
    const r = await page.request.get(path)
    assert.equal(r.status(), 200, path)
    const html = await r.text()
    assert(
      html.includes('class="footerMap"') && html.includes('https://www.google.com/maps?q='),
      path,
    )
    assert.equal(html.split('<h1').length, 2, path)
    assert(html.includes('rel="canonical"'), path)
    assert(html.includes('application/ld+json'), path)
    assert(path.startsWith('/te'), path)
    assert(html.includes('lang="te-Latn-IN"'), path)
    assert.doesNotMatch(html.replaceAll('మాత్రమే', ''), /\p{Script=Telugu}/u, path)
    assert(!html.includes('class="language"'), path)
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      if (href === '/videos/jyothishya.mp4') {
        const video = await page.request.head(href)
        assert.equal(video.status(), 200)
        assert.match(video.headers()['content-type'], /video\/mp4/)
        continue
      }
      if (href.startsWith('/')) links.add(href.split('#')[0])
      if (href.startsWith('tel:')) assert.equal(href, 'tel:+916366888444')
      if (href.includes('wa.me')) assert(href.startsWith('https://wa.me/916366888444'))
    }
  }
  assert.deepEqual(
    [...links].filter((x) => !routes.includes(x)),
    [],
  )
  console.log('Crawled', routes.length, 'pages and checked', links.size, 'internal paths')
  {
    const l = 'te'
    const keys = routes
      .filter((path) => path.startsWith('/' + l + '/') || path === '/' + l)
      .map((path) => path.slice(3))
    for (const key of keys) {
      const path = '/' + l + key
      await visit(path)
      const address = page.locator('.footerVisit address')
      assert.equal(await address.count(), 1, path)
      assert.match(
        await address.innerText(),
        /5-194\/A, Madeenaguda \(Miyapur\), Hyderabad, Telangana, India/,
        path,
      )
      if (key === '/book' || key === '/contact') await page.locator('form').waitFor()
      const name = 'Pandith Srikanth Siddhanti'
      const mentions = await page.locator('main').evaluate((main, name) => {
        const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
        let count = 0
        while (walker.nextNode()) {
          const node = walker.currentNode
          if (node.parentElement.closest('script') || !node.textContent.includes(name)) continue
          if (!node.parentElement.closest('.astrologerName')) return -1
          count++
        }
        return count
      }, name)
      assert(mentions > 0, path + ' should highlight every mention of the astrologer')
      const fees = await page.locator('.consultationFee strong').allTextContents()
      assert(fees.length > 0 && fees.every((fee) => fee === '₹499 మాత్రమే'), path)
      assert.equal(await page.locator('.consultationFee span[lang="te"]').count(), fees.length)
      assert.equal(await page.locator('.navActions .btn').textContent(), 'Book Now')
      assert.doesNotMatch(
        (await page.locator('body').innerText()).replaceAll('మాత్రమే', ''),
        /\p{Script=Telugu}|\b(Book Cheyandi|Sevalu Choodandi|499 maatrame)\b/iu,
        path,
      )
      if (key === '/panchangam') await page.locator('.calendarNav button').first().waitFor()
      assert.doesNotMatch(
        await page.locator('body').innerText(),
        /\bIST\b|India(n)? (Standard )?Tim(e|ing)|Astro Tools|Vyaasaalu/i,
        path,
      )
      for (const width of [320, 375, 390, 760, 768, 1024, 1161, 1280, 1440, 1920]) {
        await resize(width)
        const overflow = await page.evaluate(() => {
          if (document.documentElement.scrollWidth <= innerWidth + 1) return ''
          return (
            [...document.querySelectorAll('body *')]
              .filter(
                (a) => a.getBoundingClientRect().right > innerWidth + 1 && !a.closest('.hero,.cta'),
              )
              .map(
                (e) =>
                  e.className +
                  ' ' +
                  e.localName +
                  ' ' +
                  Math.round(e.getBoundingClientRect().right),
              )
              .join('|')
              .slice(0, 130) || 'overflow'
          )
        })
        if (overflow) problems.push([path, width, overflow])
      }
      {
        await resize(375)
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
        const axe = await page.evaluate(async () => {
          const res = await window.axe.run({
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            },
          })
          return res.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary])
        })
        if (axe.length) problems.push([path, axe])
      }
    }
    console.log('Layout and axe', l, JSON.stringify(problems).slice(-2000))
    await resize(375)
    await visit('/' + l + '/services/kundali')
    await page.locator('main a[href$="/book#kundali"]').click()
    await page.waitForFunction(
      () => document.querySelector('select[name=service]')?.selectedIndex === 2,
    )
    await visit('/' + l)
    assert.deepEqual(await page.locator('.featuredServices a span').allTextContents(), [
      'Love & Marriage',
      'Job & Career',
      'Business',
      'Home & Vastu',
      'Family Harmony',
      'Graha Dosha Nivarana',
    ])
    assert.match(await page.locator('.consultationDetails').innerText(), /Direct Consultation/)
    assert.match(
      await page
        .locator('.aboutHighlight .eyebrow')
        .evaluate((el) => getComputedStyle(el, '::after').backgroundImage),
      /radial-gradient/,
    )
    assert(
      await page.locator('.astrologerName').evaluateAll((nodes) =>
        nodes.every((el) => {
          const style = getComputedStyle(el)
          return style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.textDecorationLine === 'none'
        }),
      ),
    )
    assert.deepEqual(
      (await page.locator('.hero .actions a').allTextContents()).map((s) => s.trim()),
      ['Book Now', 'Our Services'],
    )
    assert.equal(await page.locator('video track[default]').getAttribute('srclang'), 'te-Latn-IN')
    assert.equal(await page.locator('.hero h1').innerText(), 'Mee Jeevithaniki Veda Jyothi')
    assert.match(await page.locator('.focusIntro').innerText(), /sampradinchandi/)
    await page.locator('.daily dd').first().waitFor()
    assert.equal(await page.locator('.daily dd').count(), 4)
    await page.locator('.navActions .menuButton').click()
    await page.locator('header dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('header dialog').waitFor({ state: 'hidden' })
    await page.locator('.navActions .menuButton').click()
    await page.locator('header dialog a[href="/' + l + '/book"]').click()
    await page.waitForURL('**/' + l + '/book')
    await page.locator('form button').click()
    await page.locator('form [role=alert]').first().waitFor()
    assert((await page.locator('form [role=alert]').count()) >= 4)
    await page.fill('[name=name]', 'Test Person')
    await page.fill('[name=phone]', '9876543210')
    await page.selectOption('[name=service]', { index: 2 })
    await page.fill('[name=date]', '2099-02-28')
    await page.fill('[name=time]', '13:23')
    await page.fill('[name=message]', 'A & B # తెలుగు')
    await page.route('https://wa.me/**', (r) => r.abort())
    const [request] = await Promise.all([
      page.waitForRequest('https://wa.me/**'),
      page.locator('form button').click(),
    ])
    const draft = new URL(request.url())
    assert.equal(draft.pathname, '/916366888444')
    assert(draft.searchParams.get('text').includes('A & B # తెలుగు'))
    for (const removed of [
      '/te/tools',
      '/te/blog',
      '/te/blog/vedic-astrology',
      '/en/blog',
      '/en/tools',
      '/te/panchangam/2000-01-01',
    ]) {
      assert.equal((await page.request.get(removed)).status(), 404, removed)
    }
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const expected = Array.from({ length: 7 }, (_, i) =>
      new Date(Date.parse(today) + i * 86400000).toISOString().slice(0, 10),
    )
    for (const date of ['2000-01-01', '2099-01-01']) {
      const res = await page.request.get('/api/panchangam?date=' + date)
      assert.match(res.headers()['cache-control'], /no-store/)
      assert.deepEqual(
        (await res.json()).days.map((d) => d.date),
        expected,
      )
    }
    await visit('/' + l + '/panchangam?date=2000-01-01')
    const buttons = page.locator('.calendarNav button')
    await buttons.first().waitFor()
    assert.deepEqual(
      await buttons.locator('time').evaluateAll((nodes) => nodes.map((el) => el.dateTime)),
      expected,
    )
    assert.equal(await page.locator('input[type=date]').count(), 0)
    assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true')
    const initial = await page.locator('.values').innerText()
    await buttons.last().click()
    assert.equal(await buttons.last().getAttribute('aria-pressed'), 'true')
    assert.notEqual(await page.locator('.values').innerText(), initial)
    await buttons.first().click()
    assert.equal(await page.locator('.values').innerText(), initial)
    await visit('/' + l + '/horoscope#pisces')
    await page.locator('.signs button[aria-pressed=true]').last().waitFor()
    await page.locator('.signs button').nth(7).click()
    await page.locator('.pills button').nth(2).click()
    assert.equal(await page.locator('.pills button').nth(2).getAttribute('aria-pressed'), 'true')
    await resize(1440)
    await visit('/' + l)
    await page.locator('.serviceMenu button').click()
    assert.equal(await page.locator('.flyout a').count(), 15)
    await page.keyboard.press('Escape')
    await page.locator('.faq button').first().click()
    assert.equal(await page.locator('.faq button').first().getAttribute('aria-expanded'), 'true')
    assert.equal(await page.locator('.welcome button').count(), 0)
    await visit('/')
    assert.equal(new URL(page.url()).pathname, '/te')
    await visit('/en/services/career?from=test')
    assert.equal(new URL(page.url()).pathname, '/te/services/career')
    assert.equal(new URL(page.url()).search, '?from=test')
    const response = await page.goto('/' + l + '/missing')
    console.log('404', l, response.status(), await page.locator('h1').allTextContents())
    assert.equal(response.status(), 404)
    console.log('Interactions passed', l)
  }
  assert.deepEqual(problems, [])
} finally {
  await browser.close()
}
