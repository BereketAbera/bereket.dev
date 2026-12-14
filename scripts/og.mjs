// Social preview cards (1200×630) for the home page and every case study, plus the
// raster icons. Renders HTML with the site's own fonts and screenshots in Playwright Chromium.
//
//   node scripts/og.mjs
//
// Writes public/og/home.png, public/og/<slug>.png, public/apple-touch-icon.png and
// public/favicon.ico. public/favicon.svg is drawn by hand and checked in.
//
// The cards follow the site's collage look: cobalt board, cream type with a tomato offset
// shadow, a yellow tag, taped prints and a torn cream strip along the bottom.
import { chromium } from '@playwright/test'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { hero } from '../app/data/home.ts'
import { profile } from '../app/data/profile.ts'
import { caseStudies, evidenceLabel } from '../app/data/work.ts'

const root = new URL('../', import.meta.url)
const file = path => fileURLToPath(new URL(path, root))
// Pages opened with setContent can't load file:// URLs, so fonts and images go in as data URLs.
const dataUrl = async (path, type) => `data:${type};base64,${(await readFile(file(path))).toString('base64')}`
const fonts = {
  jost: await dataUrl('public/fonts/jost-roman.woff2', 'font/woff2'),
  hand: await dataUrl('public/fonts/caveat-notes.woff2', 'font/woff2'),
  roman: await dataUrl('public/fonts/literata-roman.woff2', 'font/woff2'),
  geez: await dataUrl('public/fonts/noto-serif-ethiopic-signature.woff2', 'font/woff2'),
}

// The site's collage colours (app/assets/css/main.css).
const c = {
  cobalt: '#2440d8', cream: '#f7f2e8', navy: '#141a3c', navyMuted: '#4a4f6a', onCobaltMuted: '#dce0f6',
  tomato: '#e8553d', tomatoInk: '#c93a22', sun: '#ffd23f', mint: '#3ddc97', tape: 'rgb(239 226 188 / 0.82)',
}
// The favicon keeps its own palette: the paper-and-ink mark drawn in public/favicon.svg.
const iconColors = { paper: '#f5f3ee', ink: '#1a1a18', signal: '#b23a1b' }

const escape = text => String(text).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])

const fontFaces = `
  @font-face { font-family: Jost; src: url("${fonts.jost}") format("woff2"); font-weight: 100 900; }
  @font-face { font-family: "Caveat Notes"; src: url("${fonts.hand}") format("woff2"); font-weight: 600; }
  @font-face { font-family: Literata; src: url("${fonts.roman}") format("woff2"); font-weight: 300 700; }
  @font-face { font-family: Signature; src: url("${fonts.geez}") format("woff2"); font-weight: 500; }
`

/** The torn top edge of the cream strip: a fixed zigzag, so every card tears the same way. */
const torn = (() => {
  const points = []
  for (let x = 0, i = 0; x <= 100; x += 2.5, i++) points.push(`${x}% ${[10, 2, 7, 0, 12, 4, 8, 1, 6, 3][i % 10]}px`)
  return `polygon(${points.join(', ')}, 100% 100%, 0 100%)`
})()

const base = `
  ${fontFaces}
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { position: relative; background: ${c.cobalt}; color: ${c.cream}; font-family: Jost, sans-serif; }
  .tag { position: absolute; display: inline-flex; align-items: center; gap: 12px; padding: 9px 18px; background: ${c.sun}; color: ${c.navy};
         font-weight: 650; font-size: 25px; letter-spacing: 0.005em; box-shadow: 0 8px 18px rgb(8 16 80 / 0.35); }
  .tag .dot { width: 12px; height: 12px; border-radius: 99px; background: ${c.navy}; }
  .tape { position: absolute; width: 120px; height: 34px; background: ${c.tape}; z-index: 3; }
  .strip { position: absolute; left: 0; right: 0; bottom: 0; height: 104px; background: ${c.cream}; color: ${c.navy};
           clip-path: ${torn}; display: flex; align-items: center; justify-content: space-between; padding: 14px 64px 0; }
  .strip .who { font-weight: 750; font-size: 32px; letter-spacing: -0.01em; }
  .strip .geez { font-family: Signature, serif; font-weight: 500; font-size: 25px; color: ${c.navyMuted}; margin-left: 16px; }
  .strip .site { font-weight: 700; font-size: 28px; color: ${c.cobalt}; }
  .print { position: absolute; background: #fff; padding: 10px; box-shadow: 0 22px 44px rgb(8 16 80 / 0.45), 0 2px 6px rgb(8 16 80 / 0.3); }
  .print img { display: block; width: 100%; height: auto; }
`

/** The home card: the name, the tag, the headline with its underline, and the polaroid. */
function homeCard({ portrait }) {
  const [before, after] = hero.headline.split(hero.underline)
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  ${base}
  .name { position: absolute; left: 60px; top: 34px; z-index: 4; font-weight: 750; font-size: 128px; line-height: 1; letter-spacing: -0.015em;
          text-shadow: 6px 6px 0 ${c.tomato}; white-space: nowrap; }
  .tag { left: 64px; top: 196px; transform: rotate(-3deg); }
  .headline { position: absolute; left: 64px; top: 262px; width: 660px; font-weight: 700; font-size: 50px; line-height: 1.1; letter-spacing: -0.01em; text-wrap: balance; }
  .headline u { text-decoration: none; background: linear-gradient(${c.sun}, ${c.sun}) 0 92% / 100% 7px no-repeat; }
  .polaroid { position: absolute; right: 70px; top: 176px; width: 318px; padding: 14px 14px 0; background: ${c.cream}; transform: rotate(4deg); z-index: 2;
              box-shadow: 0 22px 44px rgb(8 16 80 / 0.45), 0 2px 6px rgb(8 16 80 / 0.3); }
  .polaroid img { display: block; width: 100%; aspect-ratio: 1 / 1.05; object-fit: cover; }
  .polaroid p { font-family: "Caveat Notes", cursive; font-weight: 600; font-size: 31px; color: ${c.cobalt}; text-align: center; padding: 8px 0 12px; transform: rotate(-2deg); }
  .polaroid .tape { left: 50%; top: -18px; transform: translateX(-50%) rotate(-4deg); }
  .avail { display: inline-flex; align-items: center; gap: 12px; font-weight: 600; font-size: 24px; color: ${c.navy}; }
  .avail .dot { width: 14px; height: 14px; border-radius: 99px; background: ${c.mint}; box-shadow: 0 0 0 4px rgb(61 220 151 / 0.25); }
  .strip { justify-content: flex-start; gap: 40px; }
  </style></head><body>
    <p class="name">${escape(profile.name)}</p>
    <p class="tag">${escape(hero.eyebrow)}</p>
    <p class="headline">${escape(before)}<u>${escape(hero.underline)}</u>${escape(after)}</p>
    <figure class="polaroid"><span class="tape"></span><img src="${portrait}" alt=""><p>Addis Ababa, ${escape(profile.utcOffset)}</p></figure>
    <div class="strip"><p class="site">bereket.dev</p><p class="avail"><span class="dot"></span>${escape(profile.availability)}</p></div>
  </body></html>`
}

/** One case-study card: kind and years on the yellow tag, the headline, and a taped print of the work. */
function caseCard({ tag, headline, image, stamp }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  ${base}
  .kicker { position: absolute; left: 64px; top: 50px; font-weight: 650; font-size: 22px; letter-spacing: 0.12em; text-transform: uppercase; color: ${c.onCobaltMuted}; }
  .tag { left: 64px; top: 92px; transform: rotate(-2deg); }
  .band { position: absolute; left: 64px; top: 168px; bottom: 128px; width: ${image || stamp ? 560 : 1060}px; display: flex; align-items: center; }
  h1 { font-weight: 750; font-size: 60px; line-height: 1.06; letter-spacing: -0.012em; text-wrap: balance; text-shadow: 4px 4px 0 ${c.tomato}; }
  .print { left: 660px; top: 100px; width: 500px; transform: rotate(2.5deg); }
  .print .tape { left: 50%; top: -18px; transform: translateX(-50%) rotate(-3deg); }
  .stamp { position: absolute; left: 690px; top: 160px; width: 450px; padding: 44px 36px 40px; background: ${c.cream}; color: ${c.navy}; transform: rotate(-2.5deg);
           box-shadow: 0 22px 44px rgb(8 16 80 / 0.45); }
  .stamp .big { white-space: nowrap; font-weight: 800; font-size: 82px; line-height: 1; letter-spacing: -0.02em; color: ${c.cobalt}; }
  .stamp .small { margin-top: 10px; font-weight: 650; font-size: 32px; line-height: 1.15; }
  .stamp .tape { left: 50%; top: -18px; transform: translateX(-50%) rotate(3deg); }
  </style></head><body>
    <p class="kicker">Case study</p>
    <p class="tag"><span class="dot"></span>${escape(tag)}</p>
    <div class="band"><h1 id="h">${escape(headline)}</h1></div>
    ${image ? `<figure class="print"><span class="tape"></span><img src="${image}" alt=""></figure>` : ''}
    ${stamp ? `<div class="stamp"><span class="tape"></span><p class="big">${escape(stamp[0])}</p><p class="small">${escape(stamp[1])}</p></div>` : ''}
    <div class="strip"><p><span class="who">${escape(profile.name)}</span><span class="geez" lang="am">${escape(profile.nameGeez)}</span></p><p class="site">bereket.dev</p></div>
  </body></html>`
}

/** The favicon design at any size: a serif B on paper with a red fill-handle square. */
function icon(size) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  ${fontFaces}
  * { margin: 0; }
  html, body { width: ${size}px; height: ${size}px; background: ${iconColors.paper}; overflow: hidden; }
  body { position: relative; }
  .b { position: absolute; inset: 0; display: grid; place-items: center; font-family: Literata, serif; font-weight: 620; color: ${iconColors.ink};
       font-size: ${Math.round(size * 0.8)}px; line-height: 1; padding: 0 ${Math.round(size * 0.12)}px ${Math.round(size * 0.04)}px 0; }
  .h { position: absolute; right: ${Math.round(size * 0.1)}px; bottom: ${Math.round(size * 0.1)}px; width: ${Math.round(size * 0.2)}px; height: ${Math.round(size * 0.2)}px; background: ${iconColors.signal}; }
  </style></head><body><div class="b">B</div><div class="h"></div></body></html>`
}

/** Wraps PNG bytes in a single-image ICO container (PNG-compressed entries are valid ICO). */
function ico(png, size) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(1, 4) // one image
  const entry = Buffer.alloc(16)
  entry.writeUInt8(size >= 256 ? 0 : size, 0)
  entry.writeUInt8(size >= 256 ? 0 : size, 1)
  entry.writeUInt8(0, 2) // no palette
  entry.writeUInt8(0, 3) // reserved
  entry.writeUInt16LE(1, 4) // colour planes
  entry.writeUInt16LE(32, 6) // bits per pixel
  entry.writeUInt32LE(png.length, 8)
  entry.writeUInt32LE(6 + 16, 12) // image data offset
  return Buffer.concat([header, entry, png])
}

/** Waits for the web fonts and throws if any failed, so a card never ships in a fallback face. */
async function fontsLoaded(page) {
  const failed = await page.evaluate(async () => {
    await Promise.all([...document.fonts].map(font => font.load().catch(() => {})))
    return [...document.fonts].filter(font => font.status !== 'loaded').map(font => font.family)
  })
  if (failed.length) throw new Error(`Fonts failed to load: ${failed.join(', ')}`)
}

/** The image a case study's card shows: its cover, else its first screenshot, else a page screenshot. */
const pageShots = { enderase: 'public/img/enderase/w2-provider-profile-desktop-lg.webp' }
function cardImage(item) {
  const shot = item.cover ?? item.shots[0]
  if (shot) {
    const widths = shot.widths ?? [960, 1600]
    return `public/img/projects/${shot.file}-${widths[widths.length - 1]}.webp`
  }
  return pageShots[item.slug]
}
/** Work with no screenshot gets the stamp its home-page entry carries. */
const stamps = { acelab: ['3.5 years', 'on one B2B product'] }

const cards = [
  { out: 'public/og/home.png', html: homeCard({ portrait: await dataUrl('public/img/profile-720.webp', 'image/webp') }) },
  ...await Promise.all(caseStudies.map(async (item) => {
    const image = cardImage(item)
    if (image && !existsSync(file(image))) throw new Error(`${item.slug}: ${image} is missing`)
    return {
      out: `public/og/${item.slug}.png`,
      fit: true,
      html: caseCard({
        tag: `${evidenceLabel[item.evidence]} · ${item.years}`,
        headline: item.headline,
        image: image ? await dataUrl(image, 'image/webp') : undefined,
        stamp: image ? undefined : stamps[item.slug],
      }),
    }
  })),
]

await mkdir(file('public/og'), { recursive: true })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  for (const card of cards) {
    await page.setContent(card.html, { waitUntil: 'load' })
    await fontsLoaded(page)
    // Shrink a case-study headline until it fits its band with room to spare.
    if (card.fit) {
      await page.evaluate(() => {
        const h = document.getElementById('h')
        const band = h.parentElement
        let size = 60
        while (size > 38 && (h.scrollHeight > band.clientHeight - 8 || h.scrollWidth > band.clientWidth)) {
          size -= 2
          h.style.fontSize = `${size}px`
        }
      })
    }
    await page.screenshot({ path: file(card.out) })
    console.log(card.out)
  }

  const iconPage = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 })
  await iconPage.setContent(icon(180), { waitUntil: 'load' })
  await fontsLoaded(iconPage)
  await iconPage.screenshot({ path: file('public/apple-touch-icon.png') })
  console.log('public/apple-touch-icon.png')

  await iconPage.setViewportSize({ width: 32, height: 32 })
  await iconPage.setContent(icon(32), { waitUntil: 'load' })
  await fontsLoaded(iconPage)
  const png32 = await iconPage.screenshot()
  await writeFile(file('public/favicon.ico'), ico(png32, 32))
  console.log('public/favicon.ico')
}
finally {
  await browser.close()
}

// Sanity check: every card is a 1200×630 PNG.
for (const card of cards) {
  const bytes = await readFile(file(card.out))
  const width = bytes.readUInt32BE(16)
  const height = bytes.readUInt32BE(20)
  if (width !== 1200 || height !== 630) throw new Error(`${card.out} is ${width}×${height}`)
}
