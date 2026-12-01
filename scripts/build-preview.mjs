// Builds docs/preview.png's page: the scene in light and dark side by side, with a
// stand-in chat panel. Usage: node scripts/build-preview.mjs out.html
// then screenshot it at 1600x900 (headless Chrome: --window-size=1600,900 --screenshot).
import { writeFileSync } from 'node:fs'

import { SCENE } from '../hooks/scene.js'

const out = process.argv[2]
if (!out) throw new Error('pass the output html path')

const darkBlock = SCENE.match(/@media \(prefers-color-scheme: dark\)\{(.*?\})\}/)
const light = SCENE.replace(darkBlock[0], '')
// Inline SVGs share one page's styles, so the dark copy gets names of its own.
const dark = SCENE.replace(darkBlock[0], '')
  .replace('</style>', darkBlock[1].replace(/\.bg0\{/, '.dbg0{').replace(/\.bg1\{/, '.dbg1{').replace(/\.sp\{/, '.dsp{') + '</style>')
  .replace(/\.bg0\{stop-color:#[0-9a-f]+\}\.bg1\{stop-color:#[0-9a-f]+\}\.sp\{fill:#[0-9a-f]+\}/, '')
  .replace(/class="bg0"/g, 'class="dbg0"').replace(/class="bg1"/g, 'class="dbg1"').replace(/class="sp"/g, 'class="dsp"')
  .replace(/id="bg"/g, 'id="dbg"').replace(/url\(#bg\)/g, 'url(#dbg)')
  .replace(/id="spark"/g, 'id="dspark"').replace(/#spark"/g, '#dspark"')

const MODES = {
  light: { panel: 'rgba(254,245,247,.62)', text: '#391826', muted: '#7a5263', bubble: '#f9c3d5', btext: '#45172a' },
  dark: { panel: 'rgba(45,37,49,.64)', text: '#f1ecf3', muted: '#ada0b1', bubble: '#4a2148', btext: '#ffeaf6' },
}

const half = (svg, mode) => {
  const m = MODES[mode]
  return `<div class=half><div class=bg>${svg}</div>` +
    `<div class=panel style="background:${m.panel};color:${m.text}">` +
    `<div class=bubble style="background:${m.bubble};color:${m.btext}">Make it sweeter, please</div>` +
    `<p>Done: strawberry-milk pink by day, soft plum by night, with sweets drifting down both sides.</p>` +
    `<div class=tool style="color:${m.muted}"><span style="color:#9b5de5">●</span> Edit hooks/register.tsx</div>` +
    `<div class=label style="color:${m.muted}">${mode}</div></div></div>`
}

const css = 'html,body{margin:0;width:1600px;height:900px;overflow:hidden;font:20px -apple-system,system-ui,sans-serif}' +
  '.half{position:absolute;top:0;width:800px;height:900px;overflow:hidden}.half:last-child{left:800px}' +
  '.bg,.bg svg{position:absolute;inset:0;width:100%;height:100%}' +
  '.panel{position:absolute;left:200px;right:200px;top:70px;bottom:70px;border-radius:18px;backdrop-filter:blur(6px);padding:36px 30px;box-sizing:border-box;line-height:1.5}' +
  '.bubble{margin-left:auto;width:fit-content;max-width:80%;padding:12px 16px;border-radius:14px;box-shadow:3px 3px 0 #e2789c80;margin-bottom:22px}' +
  '.tool{font:16px ui-monospace,Menlo,monospace;margin:14px 0}' +
  '.label{position:absolute;bottom:20px;left:30px;font-size:15px;letter-spacing:.08em;text-transform:uppercase}'

writeFileSync(out, `<!doctype html><meta charset=utf-8><style>${css}</style>${half(light, 'light')}${half(dark, 'dark')}`)
