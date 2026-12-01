// The pixel sweets. Each sprite is drawn as fills only; the build adds a one-pixel
// outline around the silhouette in the sprite's own outline color, so the edges
// match the sweet (a berry line on pink, a cocoa line on chocolate).
//
// Grid characters: '.' is empty, '#' is the outline color drawn by hand (to split an
// arm from a body), and every other character is a color from PAL. A variant
// recolors characters of its base, so one drawing gives several flavors.

export const PAL = {
  W: '#ffffff',
  q: '#ffe6ef', // blush
  p: '#ffc2d8', // light pink
  P: '#ff8fb8', // pink
  M: '#e65a8f', // deep pink
  R: '#ef4a66', // strawberry red
  r: '#b9304c', // red shade
  v: '#dcc8ff', // lavender light
  V: '#ad82ff', // violet
  u: '#7d55d6', // deep violet
  C: '#fff3dc', // cream
  c: '#efd6ae', // cream shade
  B: '#f6c987', // sponge
  b: '#d99b55', // sponge shade
  j: '#b98058', // milk chocolate
  H: '#8a5236', // chocolate
  h: '#5e3424', // dark chocolate
  f: '#fff0b3', // lemon light
  Y: '#ffd65c', // lemon
  y: '#eda72e', // amber
  O: '#ff9f52', // orange
  e: '#cdf5da', // mint light
  G: '#8fe3a9', // mint
  g: '#46b46a', // leaf
  t: '#a9d27c', // matcha
  T: '#78ad55', // matcha shade
  i: '#cdeaff', // sky light
  A: '#7cc8ff', // sky
  a: '#3d8fe0', // blue
  'heart-pink': '#ff4f9a',
  'heart-red': '#ee3a50',
  'heart-red-light': '#ffb3bd',
  'heart-green': '#4fd68a',
  'heart-blue': '#4fa8ff',
}

// ---------------------------------------------------------------- drawings

const cakeSlice = [
  '...........gR...',
  '..........RWRR..',
  '..........RRRr..',
  '........qqqqqqqq',
  '......qqqqqqqqqp',
  '....ppppppppppPp',
  '..BBBBBBBBBBBBBb',
  'BBBBBBBBBBBBBBBb',
  'PPMPPPPMPPPPPPPM',
  'BBBBBBBBBBBBBBBb',
  'bbbbbbbbbbbbbbbb',
]

const swissRoll = [
  '........RR....',
  '.......WRRW...',
  '...ppppWWWWpp.',
  '..CCCCCppppppP',
  '.CCPPPCCPPPPPP',
  '.CPCCCPCPMPPPP',
  '.CPCPCPCPPPPMP',
  '.CPCCPPCPPMPPM',
  '.CCPPPCCPPPPPM',
  '..CCCCCPPPPPMM',
  '...MMMMMMMMMM.',
]

const bonbon = [
  'pq.....PPPPP.....qp',
  'pqp...PWWPPPP...pqp',
  'pqpq.PWWpPPPPP.qpqp',
  '.qpqMPWpPPPPPPMqpq.',
  '.qpqMPPPPPPPPMMqpq.',
  '.qpqMPpppppPPMMqpq.',
  'pqpq.PPPPPPPMM.qpqp',
  'pqp...PPPPPMM...pqp',
  'pq.....PPMMM.....qp',
]

const popsicle = [
  '.PPPPPPP.',
  'PWPPPPPPM',
  'PWPPPPPPM',
  'PPPPPPPPM',
  'YYYYYYYYy',
  'YWYYYYYYy',
  'YYYYYYYYy',
  'GGGGGGGGg',
  'GGGGGGGGg',
  'GGGGGGGgg',
  '...CCc...',
  '...CCc...',
  '...CCc...',
  '...ccc...',
]

const milk = [
  '....WWW....',
  '...WWWWq...',
  '..WWWWWWq..',
  '.PPPPPPPPM.',
  '.pppppppPM.',
  '.pWWWWWWpM.',
  '.pWWgRgWpM.',
  '.pWRRRRWpM.',
  '.pWRfRRWpM.',
  '.pWWRRWWpM.',
  '.pWWWWWWpM.',
  '.pppppppPM.',
  '.PPPPPPPMM.',
]

const strawberry = [
  '....gg....',
  '..gggggg..',
  '.RRgRRgRR.',
  'RpfRRRRRRr',
  'RRRRRfRRRr',
  'RfRRRRRRfr',
  '.RRRfRRRr.',
  '.RRRRRRrr.',
  '..RfRRrr..',
  '...RRrr...',
  '....rr....',
]

const cone = [
  '....gRR....',
  '....RWRR...',
  '...pRRRrp..',
  '..pPPPPPPP.',
  '.pPWPPPPPPM',
  '.PWPPPPPPPM',
  'PPPPPPPPPMM',
  'PPMPPPPMPMM',
  '.bPBbBPBbB.',
  '..BBbBBbB..',
  '..BbBBbBB..',
  '...BbBBb...',
  '...BBbBB...',
  '....bBb....',
  '....BBb....',
  '.....b.....',
]

const cupcake = [
  '......R......',
  '.....RWR.....',
  '.....RRr.....',
  '....qWqqq....',
  '...qqqAqqp...',
  '..pqqqqqqpp..',
  '..qqYqqqGqp..',
  '.pqqqqqVqqpp.',
  '.qqqMqqqqqqp.',
  '.ppppppppppP.',
  '..VvVvVvVvV..',
  '..VvVvVvVvu..',
  '...vVvVvVu...',
  '...VvVvVuu...',
]

const donut = [
  '....PPPPP....',
  '..PPWPPYPPP..',
  '.PWPPAPPPPGP.',
  '.PPPPPPPPPPM.',
  'PPYPP...PPVPM',
  'PPPPM...PPPMM',
  'BPPGP...PYPMb',
  '.BPPPPPPPPMb.',
  '.BBPPBPPMBbb.',
  '..BBBBBBBbb..',
  '....bbbbb....',
]

const macaron = [
  '..pppppppp..',
  '.pWWppppppP.',
  'pWppppppppPM',
  'PPPPPPPPPPMM',
  'MpMpMpMpMpMM',
  'CCCCCCCCCCCc',
  'MpMpMpMpMpMM',
  'PPPPPPPPPPMM',
  '.PPPPPPPPMM.',
]

const chocolate = [
  '.HHHHHHHH.',
  '.HjjhHjjh.',
  '.HjHhHjHh.',
  '.Hhhhhhhh.',
  '.HjjhHjjh.',
  '.HjHhHjHh.',
  '.Hhhhhhhh.',
  'PMPPMPPPMM',
  'PpPPPPPPMM',
  'PpWWWWWPMM',
  'PpWMWMWPMM',
  'PpWWMWWPMM',
  'PPPPPPPPMM',
]

const heart = [
  'xX.XX',
  'XXXXX',
  '.XXX.',
  '..X..',
]

const biscuit = [
  '.BB.BBB.BB.',
  'BcBBBBBBBBb',
  'BBBBBBBBBBb',
  '.BBbBBBbBB.',
  'BBBBBBBBBBb',
  'BBBBBbBBBBb',
  'BBBBBBBBBBb',
  '.BBbBBBbBB.',
  'BBBBBBBBBBb',
  'BBBBBBBBBbb',
  '.bb.bbb.bb.',
]

const truffle = [
  '...HHHHH...',
  '.HHjHHHHHH.',
  'HjjHPHHPHHh',
  'HjHPHHPHHPh',
  'HHHHHHHHHHh',
  'HHPHHPHHPHh',
  'HHHPHHPHHhh',
  '.HHHHHHHhh.',
  '.VvVvVvVvu.',
  '..VvVvVvu..',
]

const bow = [
  '.PPP.....PPP.',
  'PpqPP...PPqpP',
  'PpqqPP.PPqqpP',
  'PppqqPMPqqppP',
  'PPpppMMMpppPP',
  'PppqqPMPqqppP',
  'PpqPP.M.PPqpP',
  '.PPP.MPM.PPP.',
  '....MP.PM....',
]

const mug = [
  '.HHHHHHHH...',
  'HjjCjjCjjH..',
  'HjjCCCCjjH..',
  'PqPPPPPPPMPP',
  'PqPPPPPPPM.P',
  'PqPPWPWPPM.P',
  'PqPPPWPPPMPP',
  'PqPPPPPPPMP.',
  '.PPPPPPPMM..',
  '..MMMMMMM...',
]

// The bonbon's wrappers around a new middle: rows of 5, 7, 9, 9, 9, 9, 9, 7, 5.
function bonbonAround(middle) {
  const starts = [7, 6, 5, 5, 5, 5, 5, 6, 7]
  return bonbon.map((row, y) => {
    const s = starts[y]
    const mid = middle[y]
    return row.slice(0, s) + mid + row.slice(s + mid.length)
  })
}

const stripedCandy = bonbonAround(
  [5, 7, 9, 9, 9, 9, 9, 7, 5].map((w, y) => {
    const s0 = [7, 6, 5, 5, 5, 5, 5, 6, 7][y]
    let row = ''
    for (let i = 0; i < w; i++) {
      const x = s0 + i
      const edge = i === w - 1 && y > 1
      row += edge ? 'M' : (x + y) % 4 === 0 ? 'W' : y < 3 && i < 2 ? 'p' : 'P'
    }
    return row
  }),
)

const confetti = bonbonAround([
  'qqVqq',
  'qWWqqqq',
  'qWqqqqqqq',
  'qqqqYYYqq',
  'qRRqqYqqA',
  'qRRqqqqAA',
  'qqqqqqqqp',
  'qqqqqpp',
  'qqppp',
])

// A round lollipop: a spiral of bands over a disc, on a stick, with a ribbon if asked.
function lollipop(bands, ribbon = false) {
  const size = 12
  const c = (size - 1) / 2
  const rows = []
  for (let y = 0; y < size; y++) {
    let row = ''
    for (let x = 0; x < size; x++) {
      const dx = x - c
      const dy = y - c
      const d = Math.hypot(dx, dy)
      if (d > 6) {
        row += '.'
        continue
      }
      const turn = (Math.atan2(dy, dx) / (2 * Math.PI) + 1) % 1
      const band = Math.floor(d / 1.5 + turn * bands.length) % bands.length
      row += d > 5.3 && dx < -1 && dy < -1 ? 'W' : bands[band]
    }
    rows.push(row)
  }
  if (!ribbon) {
    for (let y = 0; y < 6; y++) rows.push('.....Wc.....')
    return rows
  }
  rows.push('.BBb.yy.bBB.', 'BBBbbyybbBBB', '.BBb.yy.bBB.', '..b..PW..b..', '.....WP.....', '.....PW.....', '.....WP.....')
  return rows
}

// ---------------------------------------------------------------- the set

// Each entry: a drawing, its outline color, and an optional recolor.
export const SPRITES = {

  'cake-strawberry': { rows: cakeSlice, outline: '#8c4a3a' },
  'cake-chocolate': { rows: cakeSlice, outline: '#4a271a', map: { q: 'j', p: 'H', P: 'C', M: 'c', B: 'H', b: 'h' } },
  'cake-matcha': { rows: cakeSlice, outline: '#4e7a3a', map: { q: 'W', p: 'C', P: 't', M: 'T', R: 'G', r: 'g', W: 'e' } },
  'cake-berry': { rows: cakeSlice, outline: '#5a3a8c', map: { q: 'v', p: 'V', P: 'u', M: 'u', R: 'u', r: 'u', W: 'v' } },

  'roll-strawberry': { rows: swissRoll, outline: '#b84a72' },
  'roll-taro': { rows: swissRoll, outline: '#6a44c2', map: { P: 'V', p: 'v', M: 'u', R: 'u', r: 'u' } },
  'roll-matcha': { rows: swissRoll, outline: '#4e7a3a', map: { P: 't', p: 'e', M: 'T', R: 'H', r: 'h' } },
  'roll-cocoa': { rows: swissRoll, outline: '#4a271a', map: { P: 'H', p: 'j', M: 'h' } },

  'stripe-pink': { rows: stripedCandy, outline: '#c23f73' },
  'stripe-mint': { rows: stripedCandy, outline: '#2f9157', map: { P: 'G', M: 'g', p: 'e', q: 'W' } },
  'stripe-lemon': { rows: stripedCandy, outline: '#c98418', map: { P: 'Y', M: 'y', p: 'f', q: 'W' } },
  'stripe-grape': { rows: stripedCandy, outline: '#6a44c2', map: { P: 'V', M: 'u', p: 'v', q: 'W' } },
  'stripe-soda': { rows: stripedCandy, outline: '#2d6fb8', map: { P: 'A', M: 'a', p: 'i', q: 'W' } },

  'bonbon-pink': { rows: bonbon, outline: '#d0507f' },
  'bonbon-taro': { rows: bonbon, outline: '#7a55d0', map: { P: 'V', M: 'u', p: 'v', q: 'W' } },

  'lolly-strawberry': { rows: lollipop(['P', 'W']), outline: '#c23f73', map: {} },
  'lolly-fairground': { rows: lollipop(['R', 'W', 'A']), outline: '#b9304c', map: {} },
  'lolly-grape': { rows: lollipop(['V', 'p']), outline: '#6a44c2', map: {} },

  'popsicle-fruit': { rows: popsicle, outline: '#b9506e' },
  'popsicle-sunset': { rows: popsicle, outline: '#a8503a', map: { P: 'V', M: 'u', Y: 'O', y: 'R', G: 'p', g: 'M' } },

  'milk-strawberry': { rows: milk, outline: '#b84a72' },
  'milk-taro': { rows: milk, outline: '#6a44c2', map: { P: 'V', p: 'v', M: 'u', R: 'u', g: 'V' } },

  'berry-red': { rows: strawberry, outline: '#9a2540' },
  'berry-pink': { rows: strawberry, outline: '#c23f73', map: { R: 'P', r: 'M', f: 'W', p: 'q' } },

  'cone-strawberry': { rows: cone, outline: '#9c5a3a' },
  'cone-vanilla': { rows: cone, outline: '#9c5a3a', map: { P: 'C', p: 'W', M: 'c' } },
  'cone-mint': { rows: cone, outline: '#4a7a4a', map: { P: 'G', p: 'e', M: 'g', R: 'H', r: 'h', W: 'j' } },

  'cupcake-berry': { rows: cupcake, outline: '#7a4fa0' },
  'cupcake-pink': { rows: cupcake, outline: '#c23f73', map: { V: 'P', v: 'p', u: 'M', q: 'W', p: 'q' } },
  'cupcake-cocoa': { rows: cupcake, outline: '#5e3424', map: { q: 'j', p: 'H', W: 'C', V: 'P', v: 'p', u: 'M' } },

  'donut-pink': { rows: donut, outline: '#a8603a' },
  'donut-cocoa': { rows: donut, outline: '#4a271a', map: { P: 'H', W: 'j', M: 'h' } },
  'donut-taro': { rows: donut, outline: '#7a55a0', map: { P: 'V', W: 'v', M: 'u' } },

  'macaron-rose': { rows: macaron, outline: '#c23f73' },
  'macaron-mint': { rows: macaron, outline: '#2f9157', map: { p: 'e', P: 'G', M: 'g' } },
  'macaron-lavender': { rows: macaron, outline: '#6a44c2', map: { p: 'v', P: 'V', M: 'u' } },
  'macaron-lemon': { rows: macaron, outline: '#c98418', map: { p: 'f', P: 'Y', M: 'y' } },

  'chocolate-bar': { rows: chocolate, outline: '#3e2018' },


  // Little hearts, kept small (size), all with the first version's plum outline.
  'heart-pink': { rows: heart, outline: '#3b1d4a', size: [26, 32], map: { X: 'heart-pink', x: 'p' } },
  'heart-red': { rows: heart, outline: '#3b1d4a', size: [26, 32], map: { X: 'heart-red', x: 'heart-red-light' } },
  'heart-purple': { rows: heart, outline: '#3b1d4a', size: [26, 32], map: { X: 'V', x: 'v' } },
  'heart-green': { rows: heart, outline: '#3b1d4a', size: [26, 32], map: { X: 'heart-green', x: 'e' } },
  'heart-blue': { rows: heart, outline: '#3b1d4a', size: [26, 32], map: { X: 'heart-blue', x: 'i' } },

  'lolly-ribbon': { rows: lollipop(['p', 'P', 'M'], true), outline: '#a8406c' },
  'confetti-candy': { rows: confetti, outline: '#e0567f' },
  'biscuit-butter': { rows: biscuit, outline: '#9c6a3a' },
  'biscuit-cocoa': { rows: biscuit, outline: '#3e2018', map: { B: 'H', b: 'h', c: 'j' } },
  'truffle-cocoa': { rows: truffle, outline: '#3e2018', map: { P: 'q' } },
  'truffle-berry': { rows: truffle, outline: '#b84a72', map: { H: 'P', j: 'q', h: 'M', P: 'W' } },
  'bow-pink': { rows: bow, outline: '#c23f73' },
  'bow-lavender': { rows: bow, outline: '#6a44c2', map: { P: 'V', p: 'v', q: 'W', M: 'u' } },
  'mug-cocoa': { rows: mug, outline: '#8c3a5a' },
}

// Fills plus an outline: returns rows of hex colors (or null for empty).
export function paint(sprite) {
  const map = sprite.map ?? {}
  const src = sprite.rows
  const w = src[0].length
  for (const row of src) {
    if (row.length !== w) throw new Error(`ragged row "${row}" (${row.length}, want ${w})`)
  }
  const W = w + 2
  const H = src.length + 2
  const grid = Array.from({ length: H }, () => Array(W).fill(null))
  src.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      if (ch === '.') return
      if (ch === '#') {
        grid[y + 1][x + 1] = sprite.outline
        return
      }
      const key = map[ch] ?? ch
      const hex = PAL[key]
      if (!hex) throw new Error(`unknown color "${key}"`)
      grid[y + 1][x + 1] = { fill: hex }
    })
  })
  const filled = (x, y) => y >= 0 && y < H && x >= 0 && x < W && grid[y][x] && typeof grid[y][x] === 'object'
  const out = grid.map((row, y) =>
    row.map((cell, x) => {
      if (cell && typeof cell === 'object') return cell.fill
      if (cell) return cell
      return filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1) ? sprite.outline : null
    }),
  )
  return out
}
