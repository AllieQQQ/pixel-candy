// Builds the falling-sweets backdrop SVG for the pixel-candy mod.
// Usage: node scripts/build-scene.mjs hooks [preview.svg]   (writes hooks/scene.js and hooks/scene.d.ts)
//
// Each side has SLOTS falling slots, all at one speed and evenly spaced, so a new sweet
// appears at a steady beat with no clusters and no empty stretches. A slot holds a few
// sweets and shows the next one each time it wraps back above the window, out of
// sight, so every sweet in sprites.mjs takes a turn.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { SPRITES, paint } from './sprites.mjs'

const outDir = process.argv[2]
if (!outDir) throw new Error('pass the hooks folder')

const SLOTS = 10 // per side, as in the first version
const FALL = { l: 30, r: 34 } // seconds per fall; the sides differ so they never march in step
const COL_W = 240
const COL_H = 1000
const SPARKS = ['spark-plus', 'spark-dot', 'spark-star']

// One <g id> per sprite: a path per color, each run of pixels in a row one rectangle.
function spriteDef(id) {
  const grid = paint(SPRITES[id])
  const runs = new Map()
  grid.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      let end = x
      while (end < row.length && row[end] === c) end++
      if (c) {
        if (!runs.has(c)) runs.set(c, [])
        runs.get(c).push(`M${x} ${y}h${end - x}v1h-${end - x}z`)
      }
      x = end
    }
  })
  const paths = [...runs].map(([c, d]) => `<path fill="${c}" d="${d.join('')}"/>`).join('')
  return { svg: `<g id="${id}">${paths}</g>`, w: grid[0].length, h: grid.length }
}

// Deterministic randomness so the scene is the same each build.
let seed = 11
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

const defs = new Map(Object.keys(SPRITES).map(id => [id, spriteDef(id)]))

// Deal every sweet out: shuffled, then alternately to the two sides, then round the slots.
const all = Object.keys(SPRITES)
for (let i = all.length - 1; i > 0; i--) {
  const j = Math.floor(rnd() * (i + 1))
  ;[all[i], all[j]] = [all[j], all[i]]
}
const deal = { l: [], r: [] }
all.forEach((id, i) => deal[i % 2 ? 'r' : 'l'].push(id))
const slotsOf = side => {
  const slots = Array.from({ length: SLOTS }, () => [])
  deal[side].forEach((id, i) => slots[i % SLOTS].push(id))
  return slots
}

const turnCounts = new Set()

function column(side) {
  const items = []
  const D = FALL[side]
  slotsOf(side).forEach((ids, i) => {
    const N = ids.length
    turnCounts.add(N)
    // Size each sweet, then centre all of a slot's sweets on one point.
    const sized = ids.map(id => {
      const { w, h } = defs.get(id)
      const [lo, hi] = SPRITES[id].size ?? [50, 66]
      const unit = Math.round((((lo + rnd() * (hi - lo)) / Math.max(w, h)) * 4)) / 4
      return { id, unit, pw: w * unit, ph: h * unit }
    })
    const slotW = Math.max(...sized.map(s => s.pw))
    const room = 180 - slotW
    const cx = (side === 'l' ? 8 + rnd() * room : COL_W - 8 - slotW - rnd() * room) + slotW / 2
    // Evenly spaced through the fall, with a little jitter so it doesn't look ruled.
    const phase = (i / SLOTS + (rnd() - 0.5) * 0.03 + 1) % 1
    const delay = -(phase * D)
    // Where the slot rests if motion is off: the same point in its fall.
    const rest = Math.round(-120 + phase * (COL_H + 220))
    const sway = rnd() < 0.5 ? 's1' : 's2'
    const swayDur = (4 + rnd() * 3).toFixed(1)
    const swayDelay = (-rnd() * 6).toFixed(1)
    const uses = sized
      .map((s, k) => {
        const at = `translate(${(cx - s.pw / 2).toFixed(1)} ${(-s.ph / 2).toFixed(1)}) scale(${s.unit})`
        if (N === 1) return `<use href="#${s.id}" transform="${at}"/>`
        // Shown on every Nth fall: turn k of N. The switch lands as the slot wraps, off-screen.
        const showDelay = (delay - (N - k) * D).toFixed(1)
        return `<use class="show${N}" href="#${s.id}" transform="${at}" opacity="${k === 0 ? 1 : 0}" style="animation-duration:${N * D}s;animation-delay:${showDelay}s"/>`
      })
      .join('')
    items.push(
      `<g class="f" style="animation-duration:${D}s;animation-delay:${delay.toFixed(1)}s;transform:translateY(${rest}px)">` +
        `<g class="${sway}" style="animation-duration:${swayDur}s;animation-delay:${swayDelay}s">${uses}</g></g>`,
    )
  })
  // Sparkles that breathe in place: soft crosses, little gold diamonds and stars.
  for (let i = 0; i < 8; i++) {
    const x = side === 'l' ? 8 + rnd() * 165 : COL_W - 8 - rnd() * 165
    const y = 50 + rnd() * 860
    const kind = SPARKS[i % SPARKS.length]
    const d = (5 + rnd() * 4).toFixed(1)
    const dl = (-rnd() * 8).toFixed(1)
    items.push(
      `<use class="tw" href="#${kind}" opacity="0.5" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(3)" style="animation-duration:${d}s;animation-delay:${dl}s"/>`,
    )
  }
  const align = side === 'l' ? 'xMinYMid meet' : 'xMaxYMid meet'
  return `<svg width="100%" height="100%" viewBox="0 0 ${COL_W} ${COL_H}" preserveAspectRatio="${align}" overflow="hidden">${items.join('')}</svg>`
}

const columns = `<!-- left column of sweets -->${column('l')}<!-- right column of sweets -->${column('r')}`

// Turn k of N: visible for the first Nth of the cycle, hidden for the rest, switching
// in steps so no sweet ever fades on screen.
const showRules = [...turnCounts]
  .filter(n => n > 1)
  .map(n => `@keyframes show${n}{0%{opacity:1}${(100 / n).toFixed(3)}%{opacity:0}100%{opacity:0}}.show${n}{animation-name:show${n};animation-timing-function:step-end;animation-iteration-count:infinite}`)
  .join('')

const STYLE = [
  '.bg0{stop-color:#fce3ec}.bg1{stop-color:#fad9de}.sp{fill:#f19db9}.sy{fill:#ffc94a}',
  '@media (prefers-color-scheme: dark){.bg0{stop-color:#1f1723}.bg1{stop-color:#241920}.sp{fill:#f5b8ff}.sy{fill:#ffd65c}}',
  '.f{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}',
  '@keyframes fall{from{transform:translateY(-80px)}to{transform:translateY(1080px)}}',
  '.s1,.s2{transform-box:fill-box;transform-origin:center;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}',
  '.s1{animation-name:sway1}.s2{animation-name:sway2}',
  '@keyframes sway1{from{transform:translateX(-10px) rotate(-12deg)}to{transform:translateX(10px) rotate(12deg)}}',
  '@keyframes sway2{from{transform:translateX(8px) rotate(10deg)}to{transform:translateX(-8px) rotate(-14deg)}}',
  showRules,
  '.tw{animation-name:tw;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}',
  '@keyframes tw{from{opacity:0.2}to{opacity:0.75}}',
  '@media (prefers-reduced-motion: reduce){.f,.s1,.s2,.tw,.show2,.show3,.show4{animation:none}}',
].join('')

const defsSvg =
  `<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop class="bg0" offset="0"/><stop class="bg1" offset="1"/></linearGradient>` +
  [...defs.values()].map(d => d.svg).join('') +
  `<g id="spark-plus" class="sp"><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"/></g>` +
  `<g id="spark-dot" class="sy"><path d="M1 0h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/></g>` +
  `<g id="spark-star" class="sp"><path d="M3 0h1v2h1v1h2v1h-2v1h-1v2h-1v-2h-1v-1h-2v-1h2v-1h1z"/></g>`

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" shape-rendering="crispEdges">` +
  `<style>${STYLE}</style>` +
  `<defs>${defsSvg}</defs>` +
  `<rect width="100%" height="100%" fill="url(#bg)"/>` +
  columns +
  `</svg>`

if (svg.length > 131072) throw new Error(`scene too long: ${svg.length}`)

writeFileSync(
  join(outDir, 'scene.js'),
  `// Generated by scripts/build-scene.mjs: pixel sweets falling down both sides of the window.\nexport const SCENE = ${JSON.stringify(svg)}\n`,
)
writeFileSync(join(outDir, 'scene.d.ts'), `export declare const SCENE: string\n`)
if (process.argv[3]) writeFileSync(process.argv[3], svg)
console.log(`scene: ${svg.length} characters, ${defs.size} sweets, ${SLOTS} slots a side, turns per slot: ${[...turnCounts].join(', ')}`)
