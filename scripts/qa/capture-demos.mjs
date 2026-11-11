// Capture real product screenshots as WebP into public/shots/.
//   node scripts/qa/capture-demos.mjs            -> public pages (WatchNextAI, ComplexityLab landing)
//   node scripts/qa/capture-demos.mjs --login    -> HEADED persistent profile; YOU sign in with Google,
//                                                   then it captures the ComplexityLab analyzer.
// Playwright resolution: local 'playwright', else PLAYWRIGHT_DIR (path to a node_modules/playwright folder).
// WebP conversion uses Pillow (python). No credentials are ever read or stored by this script;
// the browser profile (.playwright-profile/) holds the session cookie locally only.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

async function loadPlaywright() {
  try { return await import('playwright') } catch {}
  const dir = process.env.PLAYWRIGHT_DIR
  if (dir) return await import(pathToFileURL(path.join(dir, 'index.mjs')).href)
  throw new Error('playwright not found. Set PLAYWRIGHT_DIR=<path to node_modules/playwright> or run via npx.')
}
const { chromium } = await loadPlaywright()

const OUT = path.resolve('public/shots')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'shots-'))
fs.mkdirSync(OUT, { recursive: true })
const LOGIN = process.argv.includes('--login')
const WATCH = 'https://watchnextai-orpin.vercel.app'
const CLAB = 'https://complexity-lab-eight.vercel.app'
const SAMPLE = `for i in range(n):\n    for j in range(n):\n        total += i * j\n`

function toWebp(png, name, maxKB = 80) {
  const out = path.join(OUT, name)
  const py = `
import sys, os
from PIL import Image
src, dst, maxkb = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
w, h = im.size
for q in (85, 78, 70, 62, 55, 48, 40, 32):
    im.save(dst, 'WEBP', quality=q, method=6)
    if os.path.getsize(dst) <= maxkb * 1024: break
print(name_placeholder, w, h, os.path.getsize(dst))
`.replace('name_placeholder', JSON.stringify(name))
  const r = spawnSync('python', ['-c', py, png, out, String(maxKB)], { encoding: 'utf8' })
  if (r.status !== 0) throw new Error(r.stderr)
  console.log(r.stdout.trim())
}

async function shoot(page, name, { fullPage = false } = {}) {
  const png = path.join(TMP, name + '.png')
  await page.screenshot({ path: png, fullPage })
  toWebp(png, name + '.webp')
}

// ComplexityLab shows a functional-cookie consent modal on first visit (own site; accept to see the page).
async function acceptConsent(page) {
  const b = page.getByRole('button', { name: /accept and continue/i })
  if (await b.isVisible({ timeout: 3000 }).catch(() => false)) await b.click()
}

async function publicRun(browser) {
  for (const [label, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile })
    const page = await ctx.newPage()
    // WatchNextAI: trending movies grid. (Search results for 'dune' hung on "Loading..." when tested on
    // 2026-11-10 because the live search request never fires, so the browse grid is the hero shot.)
    await page.goto(WATCH + '/browse?type=movies&category=trending', { waitUntil: 'networkidle' }).catch(() => {})
    await page.waitForSelector('img[src*="image.tmdb.org"]', { timeout: 20000 }).catch(() => {})
    await page.waitForTimeout(3000)
    await shoot(page, `watchnextai-${label}`)
    // ComplexityLab landing
    await page.goto(CLAB + '/', { waitUntil: 'networkidle' }).catch(() => {})
    await acceptConsent(page)
    await page.waitForTimeout(2500)
    await shoot(page, `complexitylab-${label}`)
    await ctx.close()
  }
}

async function loginRun() {
  const ctx = await chromium.launchPersistentContext(path.resolve('.playwright-profile'), {
    channel: 'chrome', headless: false, viewport: { width: 1440, height: 900 },
  })
  const page = ctx.pages()[0] || await ctx.newPage()
  await page.goto(CLAB + '/', { waitUntil: 'domcontentloaded' })
  await acceptConsent(page)
  console.log('\nSign in with Google in the opened browser window, then open the analyzer page.')
  console.log('Waiting up to 5 minutes for a textarea / code editor to appear...')
  // The analyzer is detected by an editable code input; adjust the selector if the app changes.
  const editor = page.locator('textarea, .monaco-editor, .cm-content, [contenteditable="true"]').first()
  await editor.waitFor({ state: 'visible', timeout: 5 * 60 * 1000 })
  await page.waitForTimeout(1000)
  await editor.click()
  await page.keyboard.press('Control+A')
  await page.keyboard.type(SAMPLE, { delay: 15 })
  // Try an obvious submit button; if none matches, the screenshot still shows the snippet.
  const btn = page.getByRole('button', { name: /analy[sz]e|run|submit/i }).first()
  if (await btn.count()) { await btn.click().catch(() => {}); await page.waitForTimeout(8000) }
  else await page.waitForTimeout(1500)
  await shoot(page, 'complexitylab-analyzer')
  console.log('Check public/shots/complexitylab-analyzer.webp for personal data (name/email/avatar) before using it.')
  await ctx.close()
}

if (LOGIN) await loginRun()
else {
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  await publicRun(browser)
  await browser.close()
}
fs.rmSync(TMP, { recursive: true, force: true })
