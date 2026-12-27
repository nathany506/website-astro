# Nathan Yang — Astro + Tailwind CSS Portfolio

Drop the included `src/` and `public/` folders into your Astro project root (replacing your existing `src/` folder), then run `npm run dev` to preview locally.

## Structure Overview

- `src/components/Header.astro` — Reusable sticky navigation bar (`About Me`, `Projects`, `Resume`, `Contact Me`) with active-route highlighting.
- `src/components/Footer.astro` — Reusable footer with copyright (`2026 © Nathan Yang`), email, phone, LinkedIn, and GitHub links.
- `src/components/ProjectCard.astro` — Clickable project card component supporting `imagePosition="left" | "right"` for alternating rows on the Projects page.
- `src/layouts/Layout.astro` — Base HTML document shell importing `src/styles/global.css`.
- `src/layouts/ProjectLayout.astro` — Markdown-compatible Astro layout that wraps each project writeup with `Header`, centered title/metadata, hero image, styled Markdown prose, and `Footer`.
- `src/pages/index.astro` — About Me / main page with hero banner, reusable `Header`, two-column bio + photo section, 2×2 project category image grid linking to `/projects#<category>`, and `Footer`.
- `src/pages/projects/index.astro` — Projects page with quick-jump hero banner (`Mech`, `Elec`, `Computer`, `Other`), reusable `Header`, auto-loaded Markdown project cards grouped by category, and `Footer`.
- `src/pages/projects/*.md` — Individual project pages written in Markdown. Adding a new `.md` file here automatically adds a clickable card to the matching category on `/projects`.
- `src/pages/resume.astro` & `src/pages/contact.astro` — Starter pages using `Header` and `Footer`.

## How to Customize

1. **Swap in your photos**: Replace the SVG placeholders inside `public/images/` with your own `.jpg`, `.png`, or `.webp` photos (and update the filenames in `src/pages/index.astro`, `src/pages/projects/index.astro`, or your project `.md` frontmatter).
2. **Update your bio & contact info**: Edit your bio in `src/pages/index.astro` and your email, phone, LinkedIn, and GitHub links in `src/components/Footer.astro` and `src/pages/contact.astro`.
3. **Add a new project**: Duplicate any `.md` file in `src/pages/projects/`, set `category` to `"Mechanical"`, `"Electrical"`, `"Computer"`, or `"Other"`, and write your content in Markdown.
4. **Add your resume PDF**: Place `resume.pdf` inside `public/` so the download button on `/resume` works out of the box.
