# Horse naturally

New website for Horse naturally (Ferme de l'ancienne scierie, Oltingue): horse boarding, Mountain Trail and farm products. It keeps the look, texts and photos of the current horsenaturally.com (WordPress), in French and German, and is edited with Pages CMS instead of WordPress.

Built with Next.js 14 (static export) and Tailwind CSS. GitHub Pages publishes it through `.github/workflows/deploy.yml`: every push to `main` rebuilds and publishes the site in about two minutes, including saves made in Pages CMS.

- **Preview:** https://kevc55-code.github.io/horsenaturally/fr/ (hidden from search engines)
- **Editing:** https://app.pagescms.org/kevc55-code/horsenaturally

## Editing the site (no coding)

Texts and photos live in `content/`:

| File | What it holds |
|---|---|
| `content/settings.json` | Logo, address, phone, e-mail, Facebook and newsletter links (footer) |
| `content/pages/*.json` | One file per page: `home` (accueil), `pension-chevaux`, `mountain-trail`, `produits-fermiers`, `a-propos`, `contact`, `mentions-legales`, `cgu`, `cookies` |
| `content/posts/*.json` | News posts (actualités), shown newest first on the home page |

Each file has a `fr` and a `de` section side by side. Photos are set in the French section; a German photo left empty reuses the French photo at the same place.

### Giving someone access (site owner)

1. The editor creates a free GitHub account.
2. Add them to this repository: GitHub → Settings → Collaborators → Add people.
3. They sign in at app.pagescms.org with GitHub and open **horsenaturally**. The editing screens come from `.pages.yml`.

### Making a change

1. Open **Pages du site**, **Actualités** or **Réglages du site**.
2. Change a text or a photo in the **Français** section, then the same in **Deutsch**.
3. Click **Save**. The change is online about two minutes later.

Text formatting: a blank line starts a paragraph, `- ` at the start of a line makes a bullet, `**gras**`, `*italique*`, `[texte](/contact)` links to a page of the site and `[texte](https://…)` to another site.

Each page is a list of **blocs** (bands from top to bottom): text, photo + text, boarding formula, photo band, cards, rows, checklist, table, tiles, questions, testimonials, gallery, news, contact details, video. Keep the same blocks in the same order in French and German.

A new news post: **Actualités → New entry**. The name of the entry becomes its address (`/fr/actualites/<name>/`).

Before every build `scripts/check-content.mjs` checks the files. A broken file (no title, no French or German section) stops the publication and GitHub e-mails the person who saved; the site stays on its last good version.

## Developing

```
npm ci
npm run dev            # http://localhost:3000/fr/
npm run build:site     # what GitHub publishes, into site/
npm run lint
npm run typecheck
```

`src/components/Blocks.tsx` draws every block type, `src/lib/content.ts` reads the content files, and `src/lib/markdown.tsx` handles the text formatting. The map on the Contact page and any YouTube or Vimeo video load only when clicked, so the site sets no cookies and needs no cookie banner.

## Going live at horsenaturally.com

The preview lives under `/horsenaturally`. To replace the WordPress site:

1. In `.github/workflows/deploy.yml`, set `NEXT_PUBLIC_BASE_PATH` to empty, `NEXT_PUBLIC_SITE_URL` to `https://horsenaturally.com` and `NEXT_PUBLIC_NOINDEX` to `"0"`.
2. Add `public/CNAME` containing `horsenaturally.com`, and set the custom domain in Settings → Pages.
3. At the domain's DNS host, point **only the web records** (`@` and `www`) at GitHub Pages. Leave the MX and other mail records alone so e-mail keeps working.
4. The old WordPress addresses change (for example `/contact-horse-naturally/` becomes `/fr/contact/`); add redirect pages for the most visited ones if needed.
