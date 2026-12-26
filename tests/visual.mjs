import { chromium } from 'playwright'
import { existsSync, mkdirSync } from 'node:fs'
mkdirSync('test-results', { recursive: true })
const browser = await chromium.launch({
  executablePath: existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined,
})
const page = await browser.newPage({ reducedMotion: 'reduce' })
page.on('pageerror', console.error)
page.on('console', (msg) => {
  if (msg.type() === 'error') console.log(msg.text().slice(0, 200))
})
for (const [route, width, height] of [
  ['en', 1440, 940],
  ['en', 390, 980],
  ['te', 1280, 900],
  ['te', 360, 900],
  ['en/services', 1200, 960],
  ['te/contact', 390, 1024],
  ['en/horoscope', 1200, 1000],
  ['en/book', 390, 1000],
]) {
  await page.setViewportSize({ width, height })
  const res = await page.goto((process.env.BASE_URL || 'http://localhost:3000') + '/' + route, {
    waitUntil: 'networkidle',
  })
  console.log(route, width, res.status())
  await page.screenshot({
    path: 'test-results/' + route.replace('/', '-') + width + '.jpg',
    quality: 88,
  })
}
await browser.close()
