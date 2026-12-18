# Somto Emmanuel Chinedu — Portfolio

Personal portfolio site for **Somto Emmanuel Chinedu**, Backend Engineer | Python, FastAPI, SQL.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion**, typeset in Geist, and ready to deploy on **Vercel**. Design direction: minimal, narrow single-column layout, generous whitespace, warm "paper/ink" light theme + charcoal "ink" dark theme (dark is the default), subtle scroll reveals and hover states.

## Features

- **Home** (`/`): sticky top bar (monogram, Projects nav, GitHub / Email, Resume download, theme toggle) → hero with photo, name, title, two-paragraph bio linking to the live **Docshift** demo → "Send a mail" / "Download resume" buttons ("Book a call" appears automatically once `bookingUrl` is set) → featured projects **deck carousel** (drag or swipe the front card, tap a side card, arrow buttons, dots) → experience **vertical timeline** accordion (newest first, current role badged) → compact grouped skills → education & certifications → skyline footer.
- **Projects index** (`/projects`): two-column grid of all projects with cover, tagline, summary and tech chips.
- **Project detail** (`/projects/[slug]`): overview, key features, tech stack, my role, screenshots, Live demo / GitHub links, and a "Next project" link. Statically generated per project.
- **Light / dark mode**: `.dark` class on `<html>`, default dark, persisted in `localStorage` via an inline `<head>` script (no flash of wrong theme).
- **Accessible**: semantic landmarks, skip link, alt text on every image, `aria-expanded` / `aria-controls` on the accordion, `aria-current` on the active nav link, visible `:focus-visible` rings, `prefers-reduced-motion` support, and all reveal animations fall back to visible content without JavaScript or when printing.
- **SEO**: metadata with title template, description, canonical URLs, Open Graph + Twitter `summary_large_image` cards (`/public/og.png`), per-project article metadata, favicon (`app/icon.png`).
- **Mobile-first**: 43 rem centered column, single-column grids on small screens, zero horizontal overflow.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, fully static output) |
| Language | TypeScript 5.9 (strict) |
| Styling | Tailwind CSS v4 (CSS-first config in `app/globals.css`) |
| Animation | Framer Motion 15 |
| Fonts | Geist Sans + Geist Mono (`geist` package, self-hosted) |
| Images | `next/image` with `sharp`-optimised WebP covers |

## File / folder structure

```
.
├── app/
│   ├── globals.css                 # Tailwind v4 tokens, light/dark CSS variables, utilities
│   ├── icon.png                    # Favicon (monogram)
│   ├── layout.tsx                  # Root layout: fonts, metadata/OG, theme init, header/footer
│   ├── not-found.tsx               # 404 page
│   ├── page.tsx                    # Home
│   └── projects/
│       ├── page.tsx                # /projects grid
│       └── [slug]/
│           └── page.tsx            # /projects/[slug] detail (SSG)
├── components/
│   ├── EducationList.tsx           # Education & certifications list
│   ├── ExperienceTimeline.tsx      # Vertical timeline accordion with initials logos
│   ├── FeaturedProjects.tsx        # 3D-ish deck carousel (drag / tap / arrows / dots)
│   ├── HomeHero.tsx                # Photo, name, title, bio, CTA buttons
│   ├── ProjectsGrid.tsx            # 2-col project grid for /projects
│   ├── Reveal.tsx                  # whileInView scroll reveal wrapper
│   ├── RichText.tsx                # Parses {Label|url} links and {Label} bold in bio
│   ├── SectionHeading.tsx          # Section title row
│   ├── SiteFooter.tsx              # Skyline image footer with nav
│   ├── SiteHeader.tsx              # Sticky top bar
│   ├── SkillsList.tsx              # Grouped skills definition list
│   ├── ThemeToggle.tsx             # Dark/light switch (localStorage)
│   └── icons.tsx                   # Inline SVG icons
├── data/
│   └── portfolio.ts                # ★ ALL site content lives here
├── public/
│   ├── files/Somto_Chinedu_Resume.pdf   # Resume served by "Download resume"
│   ├── projects/
│   │   ├── docshift.webp           # Cover: Docshift
│   │   ├── docshift-app.webp       # Real screenshot: Docshift UI
│   │   ├── handyapp.webp           # Cover: HandyApp
│   │   └── contacts.webp           # Cover: Contacts Book
│   ├── footer.webp                 # Footer backdrop (night amber skyline)
│   ├── og.png                      # 1200×630 Open Graph / Twitter image
│   └── photo.webp                  # Portrait avatar (real photo)
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

## Editing content

Everything — profile, bio, projects, experience, skills, education — is in [`data/portfolio.ts`](data/portfolio.ts). No component edits are needed for normal updates.

- **Bio markup**: inside `profile.bio`, write `{Docshift|https://docshift-ztn8.onrender.com}` for a link and `{Arribamax Ltd}` for bold text.
- **Skills**: groups with `core: true` (Backend, Databases) render emphasized; the rest render muted.
- **Featured projects**: the home carousel shows projects with `featured: true`, in array order (first = Docshift).
- **Adding a project**: add an entry to `projects` (unique `slug`), drop its cover into `public/projects/`, and its detail page is generated automatically at build time.
- **Experience**: entries are listed newest-first in `experience`; set `current: true` on the active role to show the "Current" badge.
- **Booking link**: set `profile.bookingUrl` to a URL and a "Book a call" button appears next to the other hero buttons.
- **Page title / social cards**: edit `metadata` in `app/layout.tsx` and replace `public/og.png` if you change branding.

## Optional follow-ups

| Item | Where | Status / action |
| --- | --- | --- |
| Site URL | `SITE_URL` in `data/portfolio.ts` | Set to `https://somto-chinedu.vercel.app` — update again if you add a custom domain. |
| Project screenshots | `screenshots` arrays in `data/portfolio.ts` | Docshift has a real UI screenshot (`docshift-app.webp`). HandyApp and Contacts Book have none — add screenshots when available; the section hides itself when empty. |
| Project links | `projects[].links` | Docshift has live + GitHub; HandyApp and Contacts Book have GitHub. Add a live demo URL if one exists. |
| Booking link | `profile.bookingUrl` | `null` → "Book a call" is hidden. Set a URL (e.g. Cal.com / Calendly) to show it. |
| Arribamax details | `experience[0]` in `data/portfolio.ts` and `public/files/Somto_Chinedu_Resume.pdf` | Location is omitted and bullets are generic (regression testing, test cases, defect tracking). Add tools (Jira, Postman, etc.), metrics and location when available. |
| Resume | `public/files/Somto_Chinedu_Resume.pdf` | Updated build: adds the Personal Portfolio Website project and the Arribamax Ltd role, removes LinkedIn and filler bullets, consolidates skills. A copy is also at `C:\Users\user\Documents\Somto's cvs\Somto_Chinedu_Resume_Updated.pdf`. |
| Core gap | – | No database-backed project yet (FastAPI + PostgreSQL/SQLAlchemy + JWT auth + CI). This is the highest-impact next addition. |

## Run locally

Requires Node.js 20+ (tested on Node 24).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build check:

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository (`.gitignore` already excludes `node_modules`, `.next`, etc.):
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/SectorInc/<repo-name>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and **Import** the repository.
3. Vercel auto-detects **Next.js** — keep the defaults (Build Command `next build`, Output `Next.js`, Install `npm install`). No environment variables are required.
4. Click **Deploy**. You'll get a `https://<project>.vercel.app` URL (e.g. `https://somto-chinedu.vercel.app`).
5. Update `SITE_URL` in `data/portfolio.ts` to that URL (or your custom domain) and commit — this keeps canonical and Open Graph URLs correct.
6. Optional: in Vercel → Project → Settings → Domains, add a custom domain.

Every subsequent `git push` to `main` redeploys automatically.
