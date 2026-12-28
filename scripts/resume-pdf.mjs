#!/usr/bin/env node
/**
 * Writes the ATS-readable resume PDF by printing the live /resume page.
 *
 * The page is the source of truth, so the PDF and the site cannot drift: this
 * script only prints what the browser renders, with the print stylesheet in
 * src/index.css (white A4, nav/menu/video/buttons hidden).
 *
 * It never runs a build. Start the site and point BASE at it:
 *
 *   BASE=http://127.0.0.1:4391 node scripts/resume-pdf.mjs
 *
 * Output: public/assets/resume/raqeeb-hussain-resume.pdf
 */
import { chromium } from '/home/euphoria/euphoria-v2/work/raqeeb-website/node_modules/playwright/index.mjs'
import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'public/assets/resume/raqeeb-hussain-resume.pdf')
const BASE = (process.env.BASE || 'http://127.0.0.1:4391').replace(/\/+$/, '')
const PAGE = '/resume'

const fail = (message) => {
  console.error(`resume-pdf: ${message}`)
  process.exitCode = 1
}

const browser = await chromium.launch()

try {
  const page = await browser.newPage({ viewport: { width: 1240, height: 900 } })

  page.on('pageerror', (error) => {
    console.error(`resume-pdf: page error: ${error.message}`)
    process.exitCode = 1
  })

  const response = await page.goto(`${BASE}${PAGE}`, { waitUntil: 'networkidle' })
  if (!response || !response.ok()) {
    fail(`GET ${BASE}${PAGE} returned ${response ? response.status() : 'no response'}`)
  }

  // Wait for the resume itself, not for a redirect to the homepage.
  await page.waitForFunction(
    () => document.querySelector('h1')?.textContent?.includes('RAQEEB HUSSAIN'),
    null,
    { timeout: 10000 },
  )
  await page.evaluate(() => document.fonts.ready)

  await mkdir(path.dirname(OUT), { recursive: true })
  await page.pdf({
    path: OUT,
    format: 'A4',
    printBackground: true,
    margin: { top: '14mm', bottom: '14mm', left: '16mm', right: '16mm' },
  })

  const { size } = await stat(OUT)
  if (size === 0) {
    fail('PDF was written but is empty')
  } else {
    console.log(`resume-pdf: wrote ${OUT} (${size} bytes)`)
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error))
} finally {
  await browser.close()
}