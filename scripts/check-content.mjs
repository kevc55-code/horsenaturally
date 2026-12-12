// Checks the content files before every build (npm run build:site).
//
// Stops the build (the live site keeps its last good version, and the person
// who saved gets GitHub's failed-run e-mail with this report) when:
//   - a file is not valid JSON, or has no French or no German section;
//   - a page has no title, or a block has no type.
// Only warns (the build goes on) for:
//   - French and German blocks that are not in the same order, so German
//     photos may not come from the right French block;
//   - a photo, video or page link that points to nothing;
//   - an odd number of ** (bold that is never closed).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const LANGS = ['fr', 'de']
const errors = []
const warnings = []

const pages = readdirSync('content/pages').filter((f) => f.endsWith('.json'))
const posts = readdirSync('content/posts').filter((f) => f.endsWith('.json'))
const pageSlugs = new Set(pages.map((f) => f.replace(/\.json$/, '')).filter((s) => s !== 'home'))
const postSlugs = new Set(posts.map((f) => f.replace(/\.json$/, '')))

function walk(value, visit, path = '') {
  if (typeof value === 'string') visit(value, path)
  else if (Array.isArray(value)) value.forEach((v, i) => walk(v, visit, `${path}[${i}]`))
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, visit, path ? `${path}.${k}` : k)
}

function checkStrings(file, lang, data) {
  walk(data, (s, path) => {
    if ((s.match(/\*\*/g) || []).length % 2) warnings.push(`${file} (${lang}) ${path} : un ** de gras n'est pas refermé.`)
    const refs = [...s.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1])
    if (/^\/(images|videos)\//.test(s)) refs.push(s)
    if (/(^|\.)(buttonHref|href)$/.test(path) && s.startsWith('/')) refs.push(s)
    for (const ref of refs) {
      const clean = ref.split('#')[0].replace(/\/$/, '')
      if (/^\/(images|videos)\//.test(clean)) {
        if (!existsSync(join('public', decodeURI(clean)))) warnings.push(`${file} (${lang}) ${path} : fichier introuvable ${clean}`)
      } else if (clean === '' || clean === '/') {
        continue
      } else if (clean.startsWith('/actualites/')) {
        if (!postSlugs.has(clean.slice('/actualites/'.length))) warnings.push(`${file} (${lang}) ${path} : actualité introuvable ${clean}`)
      } else if (!pageSlugs.has(clean.slice(1))) {
        warnings.push(`${file} (${lang}) ${path} : page introuvable ${clean}`)
      }
    }
  })
}

function load(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (e) {
    errors.push(`${file} : fichier illisible (${e.message}).`)
    return null
  }
}

for (const f of pages) {
  const file = `content/pages/${f}`
  const data = load(file)
  if (!data) continue
  for (const lang of LANGS) {
    const page = data[lang]
    if (!page) {
      errors.push(`${file} : section ${lang} manquante.`)
      continue
    }
    if (!page.hero?.title) errors.push(`${file} (${lang}) : titre de la page manquant.`)
    ;(page.blocks || []).forEach((b, i) => {
      if (!b?.type) errors.push(`${file} (${lang}) bloc ${i + 1} : type de bloc manquant.`)
    })
    checkStrings(file, lang, page)
  }
  if (data.fr && data.de) {
    const a = (data.fr.blocks || []).map((b) => b?.type).join(',')
    const b = (data.de.blocks || []).map((b) => b?.type).join(',')
    if (a !== b) warnings.push(`${file} : les blocs français (${a}) et allemands (${b}) ne sont pas dans le même ordre.`)
  }
}

for (const f of posts) {
  const file = `content/posts/${f}`
  const data = load(file)
  if (!data) continue
  for (const lang of LANGS) {
    if (!data[lang]) errors.push(`${file} : section ${lang} manquante.`)
    else {
      if (!data[lang].title) errors.push(`${file} (${lang}) : titre manquant.`)
      checkStrings(file, lang, data[lang])
    }
  }
}

const settings = existsSync('content/settings.json') ? load('content/settings.json') : null
if (settings) checkStrings('content/settings.json', 'réglages', settings)

for (const w of warnings) console.warn(`attention : ${w}`)
if (errors.length) {
  console.error('\nLe site n\'a pas été publié, à corriger dans Pages CMS :')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`check-content: ${pages.length} pages, ${posts.length} actualités, ${warnings.length} avertissement(s), aucune erreur`)
