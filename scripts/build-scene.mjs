// Builds the falling-sweets backdrop SVG for the pixel-candy mod.
// Usage: node scripts/build-scene.mjs hooks [preview.svg]   (writes hooks/scene.js and hooks/scene.d.ts)
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const outDir = process.argv[2]
if (!outDir) throw new Error('pass the hooks folder')

const PAL = {
  K: '#3b1d4a', // outline plum
  P: '#ff7eb6', // pink
  p: '#ffc4de', // light pink
  M: '#ff4f9a', // hot pink
  V: '#a66cff', // violet
  v: '#d9c2ff', // lavender
  W: '#ffffff',
  C: '#fff1d6', // cream
  B: '#f2c27e', // sponge / dough
  b: '#d9984f', // toasted sponge
  R: '#ee3a62', // cherry
  Y: '#ffd36b', // yellow sprinkle
  G: '#7fe3c6', // mint sprinkle
}

const SPRITES = {
  candy: [
    'KK..........KK',
    'KpK..KKKK..KpK',
    'KPpKKMWPPKKpPK',
    'KPPPKMPPMKPPPK',
    'KPpKKMPPMKKpPK',
    'KpK..KKKK..KpK',
    'KK..........KK',
  ],
  lolly: [
    '..KKKKK..',
    '.KVVVVVK.',
    'KVPPPPPVK',
    'KVPWWWPVK',
    'KVPWVWPVK',
    'KVPWWPPVK',
    'KVPPPPVVK',
    '.KVVVVVK.',
    '..KKWKK..',
    '...KWK...',
    '...KWK...',
    '...KWK...',
    '...KWK...',
    '...KKK...',
  ],
  cake: [
    '.....KKK.....',
    '....KRRpK....',
    '....KRRRK....',
    '.KKKKKKKKKKK.',
    'KWWWWWWWWWWWK',
    'KWWPWWWWPWWWK',
    'KBBPBBBBPBBBK',
    'KBBBBBBBBBBBK',
    'KPPPPPPPPPPPK',
    'KBBBBBBBBBBBK',
    'KbbbbbbbbbbbK',
    '.KKKKKKKKKKK.',
  ],
  cupcake: [
    '....KKK....',
    '...KRRpK...',
    '...KRRRK...',
    '..KpppppK..',
    '.KppYppVpK.',
    'KpGpppppVpK',
    'KpppppGpppK',
    'KKKKKKKKKKK',
    '.KVvVvVvVK.',
    '.KVvVvVvVK.',
    '..KvVvVvK..',
    '..KKKKKKK..',
  ],
  donut: [
    '...KKKKK...',
    '.KKPPPPPKK.',
    '.KPPYPPGPK.',
    'KPGPPPPPVPK',
    'KPPPKKKPPPK',
    'KPVPK.KPYPK',
    'KPPPKKKPPPK',
    'KBPPPVPPPBK',
    '.KBBPPPPBK.',
    '.KKBBBBBKK.',
    '...KKKKK...',
  ],
  heart: [
    '.KK.KK.',
    'KpMKMMK',
    'KMMMMMK',
    '.KMMMK.',
    '..KMK..',
    '...K...',
  ],
  macaron: [
    '.KKKKKKK.',
    'KvVVVVVVK',
    'KVVVVVVVK',
    'KCCCCCCCK',
    'KVVVVVVVK',
    '.KKKKKKK.',
  ],
}

// One <g id> per sprite: a path per color, each pixel run a rectangle.
function spriteDef(id, rows) {
  const runs = {}
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let end = x
      while (end < row.length && row[end] === ch) end++
      if (ch !== '.') {
        if (!PAL[ch]) throw new Error(`unknown color ${ch} in ${id}`)
        ;(runs[ch] ??= []).push(`M${x} ${y}h${end - x}v1h-${end - x}z`)
      }
      x = end
    }
  })
  const paths = Object.entries(runs)
    .map(([ch, d]) => `<path fill="${PAL[ch]}" d="${d.join('')}"/>`)
    .join('')
  return `<g id="${id}">${paths}</g>`
}

const size = id => ({ w: SPRITES[id][0].length, h: SPRITES[id].length })

// Deterministic randomness so the scene is the same each build.
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

const ORDER = ['cake', 'candy', 'cupcake', 'lolly', 'donut', 'heart', 'macaron', 'candy', 'cupcake', 'heart']
const COL_W = 240
const COL_H = 1000

function column(side) {
  const items = []
  const n = ORDER.length
  for (let i = 0; i < n; i++) {
    const id = ORDER[(i + (side === 'r' ? 4 : 0)) % n]
    const { w } = size(id)
    const unit = [4.5, 5, 5.5, 6][Math.floor(rnd() * 4)]
    const pw = w * unit
    // Left column keeps sweets near the left edge, right column near the right.
    const lane = side === 'l' ? 10 + rnd() * (165 - pw) : COL_W - 10 - pw - rnd() * (165 - pw)
    const x = Math.max(4, Math.min(COL_W - pw - 4, lane))
    const dur = 22 + rnd() * 14
    // Spread start times evenly through the fall so the column never bunches.
    const phase = (i / n + rnd() * 0.06) % 1
    const delay = -(phase * dur)
    // Where the sweet rests if motion is off: the same point in its fall.
    const rest = Math.round(-120 + phase * (COL_H + 220))
    const sway = rnd() < 0.5 ? 's1' : 's2'
    const swayDur = (4 + rnd() * 3).toFixed(1)
    const swayDelay = (-rnd() * 6).toFixed(1)
    items.push(
      `<g transform="translate(${x.toFixed(1)} 0)">` +
        `<g class="f" style="animation-duration:${dur.toFixed(1)}s;animation-delay:${delay.toFixed(1)}s;transform:translateY(${rest}px)">` +
        `<g class="${sway}" style="animation-duration:${swayDur}s;animation-delay:${swayDelay}s">` +
        `<use href="#${id}" transform="scale(${unit})"/>` +
        `</g></g></g>`,
    )
  }
  // A few soft pixel sparkles that breathe in place.
  for (let i = 0; i < 6; i++) {
    const x = side === 'l' ? 8 + rnd() * 165 : COL_W - 8 - rnd() * 165
    const y = 60 + rnd() * 820
    const d = (5 + rnd() * 4).toFixed(1)
    const dl = (-rnd() * 8).toFixed(1)
    items.push(
      `<use class="tw" href="#spark" opacity="0.5" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(3)" style="animation-duration:${d}s;animation-delay:${dl}s"/>`,
    )
  }
  const align = side === 'l' ? 'xMinYMid meet' : 'xMaxYMid meet'
  return `<svg width="100%" height="100%" viewBox="0 0 ${COL_W} ${COL_H}" preserveAspectRatio="${align}" overflow="hidden">${items.join('')}</svg>`
}

const STYLE = [
  '.bg0{stop-color:#f4eff6}.bg1{stop-color:#f5edf1}.sp{fill:#c9a3ff}',
  '@media (prefers-color-scheme: dark){.bg0{stop-color:#1f1723}.bg1{stop-color:#241920}.sp{fill:#f5b8ff}}',
  '.f{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}',
  '@keyframes fall{from{transform:translateY(-120px)}to{transform:translateY(1100px)}}',
  '.s1,.s2{transform-box:fill-box;transform-origin:center;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}',
  '.s1{animation-name:sway1}.s2{animation-name:sway2}',
  '@keyframes sway1{from{transform:translateX(-10px) rotate(-12deg)}to{transform:translateX(10px) rotate(12deg)}}',
  '@keyframes sway2{from{transform:translateX(8px) rotate(10deg)}to{transform:translateX(-8px) rotate(-14deg)}}',
  '.tw{animation-name:tw;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}',
  '@keyframes tw{from{opacity:0.2}to{opacity:0.75}}',
  '@media (prefers-reduced-motion: reduce){.f,.s1,.s2,.tw{animation:none}}',
].join('')

const defs =
  `<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop class="bg0" offset="0"/><stop class="bg1" offset="1"/></linearGradient>` +
  Object.entries(SPRITES)
    .map(([id, rows]) => spriteDef(id, rows))
    .join('') +
  `<g id="spark" class="sp"><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"/></g>`

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" shape-rendering="crispEdges">` +
  `<style>${STYLE}</style>` +
  `<defs>${defs}</defs>` +
  `<rect width="100%" height="100%" fill="url(#bg)"/>` +
  `<!-- left column of sweets -->` +
  column('l') +
  `<!-- right column of sweets -->` +
  column('r') +
  `</svg>`

if (svg.length > 131072) throw new Error(`scene too long: ${svg.length}`)

writeFileSync(
  join(outDir, 'scene.js'),
  `// Generated: pixel candies and cakes falling down both sides of the window.\nexport const SCENE = ${JSON.stringify(svg)}\n`,
)
writeFileSync(join(outDir, 'scene.d.ts'), `export declare const SCENE: string\n`)
if (process.argv[3]) writeFileSync(process.argv[3], svg)
console.log(`scene: ${svg.length} characters`)
