// Builds what GitHub Pages publishes, into site/.
//
// Where the site is published is set by three variables (see
// .github/workflows/deploy.yml):
//   NEXT_PUBLIC_BASE_PATH  sub-folder, e.g. /horsenaturally for the preview
//                          at kevc55-code.github.io/horsenaturally; empty on the real domain
//   NEXT_PUBLIC_SITE_URL   full address, used for canonical links and the sitemap
//   NEXT_PUBLIC_NOINDEX    1 keeps search engines away (preview)
import { execSync } from 'node:child_process'
import { rename, rm } from 'node:fs/promises'

// Stop before building if a content file is broken (see scripts/check-content.mjs).
execSync('node scripts/check-content.mjs', { stdio: 'inherit' })

await rm('site', { recursive: true, force: true })
execSync('npm run build', { stdio: 'inherit' })
await rename('out', 'site')
console.log('build-site: site ready in site/')
