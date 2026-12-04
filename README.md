# adityawardhanm.github.io

Portfolio website built with Astro + Tailwind CSS, deployed to GitHub Pages via GitHub Actions.

## Stack

- **Framework:** [Astro](https://astro.build)
- **Styling:** Tailwind CSS
- **Content:** Markdown/MDX content collections (`src/content/projects`)
- **Hosting:** GitHub Pages
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`), auto-deploys on push to `main`

## Structure

- `src/pages/index.astro` — landing page (intro + featured projects)
- `src/pages/timeline.astro` — chronological project history
- `src/pages/projects/` — project listing + `[slug].astro` detail page
- `src/pages/about.astro` — CV-style profile, contact links, resume
- `src/content/projects/*.md` — one file per project (frontmatter: title, summary, date, tags, contributors, github, image, pdf, featured)

## Getting started

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # preview the production build
```

## Filling in your content

1. Replace placeholder text in `src/pages/index.astro`, `about.astro`, `Nav.astro`, `Footer.astro` (search for `TODO`).
2. Add/edit project files in `src/content/projects/`.
3. Replace `public/resume.pdf` and `public/profile-placeholder.svg` with your real files.
4. In GitHub repo settings → Pages, set the source to **GitHub Actions**.
5. Push to `main` — the site deploys automatically.
