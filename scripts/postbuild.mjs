// Runs after `next build` (static export into out/).
// 1. Shrinks oversized photos in the published copy only: originals in
//    public/images stay untouched, so editors can upload straight from a phone.
// 2. Writes the entry page (sends visitors to French or German) and the
//    "page not found" page, both in French and German.
import { readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT = 'out'
const MAX_WIDTH = 2000
const JPEG_QUALITY = 80
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://horsenaturally.com').replace(/\/$/, '')
const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === '1'

async function optimizeImages(dir) {
  let saved = 0
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      saved += await optimizeImages(file)
      continue
    }
    const ext = path.extname(entry.name).toLowerCase()
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue

    const input = await readFile(file)
    let pipeline = sharp(input, { failOn: 'none' }).rotate() // honour phone EXIF orientation
    const { width } = await pipeline.metadata()
    if (width && width > MAX_WIDTH) pipeline = pipeline.resize({ width: MAX_WIDTH })

    if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true })
    else if (ext === '.webp') pipeline = pipeline.webp({ quality: JPEG_QUALITY })
    else pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true })

    const output = await pipeline.toBuffer()
    if (output.length < input.length) {
      await writeFile(file, output)
      saved += input.length - output.length
    }
  }
  return saved
}

const imagesDir = path.join(OUT, 'images')
if (await stat(imagesDir).catch(() => null)) {
  const saved = await optimizeImages(imagesDir)
  console.log(`postbuild: images optimised, saved ${(saved / 1024 / 1024).toFixed(1)} MB`)
}

const robots = NOINDEX ? '\n  <meta name="robots" content="noindex">' : ''
const style = `<style>
    body { margin: 0; font-family: Roboto, Helvetica, Arial, sans-serif; color: #323335; }
    header { background: #82A731; padding: 12px 24px; }
    header img { height: 66px; display: block; background: #fff; }
    main { max-width: 640px; margin: 0 auto; padding: 56px 24px; text-align: center; }
    h1 { font-family: Poppins, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 30px; margin: 0 0 12px; }
    p { margin: 4px 0 24px; }
    .btn { display: inline-block; background: #434D2E; color: #fff; text-decoration: none; font-weight: 700; padding: 8px 20px; border-radius: 20px; }
    .btn:hover { background: #5A663D; }
    .de { margin-top: 48px; }
  </style>`

// Entry page: German browsers go to /de/, everyone else to /fr/.
await writeFile(
  path.join(OUT, 'index.html'),
  `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${robots}
  <title>Horse Naturally</title>
  <link rel="icon" href="${BASE}/icon.png">
  <link rel="canonical" href="${SITE_URL}/fr/">
  <link rel="alternate" hreflang="fr" href="${SITE_URL}/fr/">
  <link rel="alternate" hreflang="de" href="${SITE_URL}/de/">
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}/fr/">
  <script>
    (function () {
      var prefs = navigator.languages || [navigator.language || 'fr']
      var lang = 'fr'
      for (var i = 0; i < prefs.length; i++) {
        var code = String(prefs[i]).slice(0, 2).toLowerCase()
        if (code === 'fr') break
        if (code === 'de') { lang = 'de'; break }
      }
      location.replace('${BASE}/' + lang + '/')
    })()
  </script>
  <noscript><meta http-equiv="refresh" content="0; url=${BASE}/fr/"></noscript>
</head>
<body>
  <p style="text-align:center;padding:4rem 1rem;font-family:sans-serif"><a href="${BASE}/fr/">Français</a> · <a href="${BASE}/de/">Deutsch</a></p>
</body>
</html>
`,
)

await writeFile(
  path.join(OUT, '404.html'),
  `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Page introuvable - Horse Naturally</title>
  <link rel="icon" href="${BASE}/icon.png">
  ${style}
</head>
<body>
  <header><a href="${BASE}/fr/"><img src="${BASE}/images/logo-horsenaturally.jpg" alt="Horse naturally"></a></header>
  <main>
    <h1>Page introuvable</h1>
    <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
    <a class="btn" href="${BASE}/fr/">Retour à l'accueil</a>
    <div class="de" lang="de">
      <p>Diese Seite existiert nicht oder wurde verschoben.</p>
      <a class="btn" href="${BASE}/de/">Zur Startseite</a>
    </div>
  </main>
</body>
</html>
`,
)
console.log('postbuild: entry page and 404 page written')
