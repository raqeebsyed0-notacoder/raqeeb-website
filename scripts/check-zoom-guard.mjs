// Guards the fullscreen zoom fix against upstream Archify regeneration.
//
// The 10 generated diagrams carry a one-line patch (zoom() must not scroll a
// page that is not in ordinary flow). Archify regeneration overwrites those
// files, which would silently restore the full-screen jump/clipping bug. This
// check fails if the patch disappears or if the viewer stops using the
// presentation stage in fullscreen.
//
// Run: node scripts/check-zoom-guard.mjs
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const diagramFiles = [
  'public/assets/ai/diagrams/fleet/fleet-request-chain.html',
  'public/assets/ai/diagrams/fleet/fleet-topology.html',
  'public/assets/ai/diagrams/operations-marketing/market-intel-dataflow.html',
  'public/assets/ai/diagrams/operations-marketing/operations-architecture.html',
  'public/assets/ai/diagrams/platform/fig1-skills-path.html',
  'public/assets/ai/diagrams/platform/fig2-engine-fork.html',
  'public/assets/ai/diagrams/platform/fig3-paperclip.html',
  'public/assets/ai/diagrams/platform/fig4-automations.html',
  'public/assets/ai/diagrams/products/approval-inbox.html',
  'public/assets/ai/diagrams/products/leadjin-portal.html',
]

const gated = 'var longDiagram = ordinaryPage() && svg.clientHeight > window.innerHeight'
const viewer = 'src/components/html-embed-viewer.tsx'

let failures = 0
const fail = (msg) => { failures++; console.log(`FAIL  ${msg}`) }
const pass = (msg) => console.log(`PASS  ${msg}`)

for (const file of diagramFiles) {
  const path = join(root, file)
  if (!existsSync(path)) { fail(`missing ${file}`); continue }
  const html = readFileSync(path, 'utf8')
  if (!html.includes(gated)) fail(`${file}: zoom() longDiagram is not gated with ordinaryPage()`)
  else pass(`${file}`)
}

const viewerPath = join(root, viewer)
if (!existsSync(viewerPath)) {
  fail(`missing ${viewer}`)
} else {
  const src = readFileSync(viewerPath, 'utf8')
  if (!src.includes("withParam(withoutEmbed(src), 'present', '1')")) fail(`${viewer}: fullscreen is not loading the presentation stage`)
  else pass(`${viewer}: fullscreen uses present=1`)
  // Scope the iframe check to the fullscreen branch: the inline embed must keep embedSrc.
  const fsIdx = src.indexOf('if (isFullscreen)')
  const fsEnd = fsIdx === -1 ? -1 : src.indexOf('\n  }', fsIdx)
  const fsBlock = fsIdx === -1 || fsEnd === -1 ? '' : src.slice(fsIdx, fsEnd)
  if (!fsBlock.includes('src={fullscreenSrc}')) fail(`${viewer}: fullscreen iframe does not use fullscreenSrc`)
  else pass(`${viewer}: fullscreen iframe uses fullscreenSrc`)
  if (fsBlock.includes('src={embedSrc}')) fail(`${viewer}: fullscreen iframe still reuses embedSrc`)
  else pass(`${viewer}: fullscreen iframe does not reuse embedSrc`)
}

console.log(failures === 0 ? '\nRESULT: ALL CHECKS PASS' : `\nRESULT: ${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)