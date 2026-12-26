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
  assert.equal(routes.length, 70)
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
    assert(html.includes('lang="' + path.split('/')[1] + '"'), path)
    assert(html.includes('hreflang="te-IN"') || html.includes('hrefLang="te-IN"'))
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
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
  for (const l of ['en', 'te']) {
    const keys = routes
      .filter((path) => path.startsWith('/' + l + '/') || path === '/' + l)
      .map((path) => path.slice(3))
    for (const key of keys) {
      const path = '/' + l + key
      await visit(path)
      if (key === '/panchangam' || key === '/tools')
        await page.locator('input[type=date]').waitFor()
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
        await resize(l === 'te' ? 375 : 1440)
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
    assert.equal(await page.locator('.featuredServices a').count(), 6)
    await page.locator('.daily dd').first().waitFor()
    assert.equal(await page.locator('.daily dd').count(), 4)
    await page.locator('.navActions .menuButton').click()
    await page.locator('dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
    await page.locator('.navActions .menuButton').click()
    await page.locator('dialog a[href="/' + l + '/book"]').click()
    await page.waitForURL('**/' + l + '/book')
    await page.locator('form button').click()
    await page.locator('form [role=alert]').first().waitFor()
    assert((await page.locator('form [role=alert]').count()) >= 4)
    await page.fill('[name=name]', l === 'te' ? 'పరీక్ష పేరు' : 'Test Person')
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
    await visit('/' + l + '/panchangam')
    await page.fill('input[type=date]', '2025-01-14')
    assert((await page.locator('dl').innerText()).includes('06:49'))
    await page.locator('.calendarNav button').last().click()
    assert.equal(await page.locator('input[type=date]').inputValue(), '2025-01-15')
    await page.locator('.calendarNav button').first().click()
    assert.equal(await page.locator('input[type=date]').inputValue(), '2025-01-14')
    await visit('/' + l + '/tools#kundali')
    for (const i of [0, 1, 2, 3, 4, 5]) {
      await page.locator('.pills button').nth(i).click()
      for (const input of await page.locator('input[type=date]').all())
        await input.fill('2000-01-01')
      for (const input of await page.locator('input[type=time]').all()) await input.fill('17:30')
      if (i === 0) {
        await page.selectOption('select[name=city]', 'custom')
        await page.fill('input[name=lat]', '17.385')
        await page.fill('input[name=lng]', '78.4867')
      }
      await page.locator('form button').click()
      await page.locator('dl').waitFor()
      if (i === 0)
        assert((await page.locator('dl').innerText()).includes(l === 'en' ? 'Swati' : 'స్వాతి'))
      if (i === 3) assert((await page.locator('dl').innerText()).includes('0 / 8'))
    }
    await page.locator('.pills button').nth(6).click()
    await page.locator('input[type=date]').waitFor()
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
    await page.locator('.navActions .language').click()
    const other = l === 'te' ? 'en' : 'te'
    await page.waitForURL('**/' + other)
    await visit('/')
    assert.equal(new URL(page.url()).pathname, '/' + other)
    const response = await page.goto('/' + l + '/missing')
    console.log('404', l, response.status(), await page.locator('h1').allTextContents())
    assert.equal(response.status(), 404)
    console.log('Interactions passed', l)
  }
  assert.deepEqual(problems, [])
} finally {
  await browser.close()
}
