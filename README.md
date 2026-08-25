# Idakwo Samuel — Portfolio

A dark, motion-heavy portfolio built with Next.js 16 (App Router), React 19,
Tailwind CSS v4, Motion and Lenis.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Where to edit things

| What | File |
| --- | --- |
| Name, role, email, social links | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Skills and career timeline | `src/data/skills.ts` |
| Blog posts | `src/content/posts/*.mdx` |
| Colours, fonts, gradients | `src/app/globals.css` (`@theme` block) |

Everything on the homepage reads from those files — you should not need to
touch a component to change the content.

### Adding a project

Append an entry to the `projects` array in `src/data/projects.ts`. The detail
page at `/projects/<slug>` and the homepage card are both generated from it.

### Adding a blog post

Drop a `.mdx` file into `src/content/posts/`. Frontmatter:

```yaml
---
title: "Post title"
summary: "One line shown in the list."
date: "2026-07-19"     # sorts newest first
tags: ["typescript", "postgres"]
---
```

Reading time is calculated automatically. The three newest posts also appear on
the homepage.

## Motion architecture

- `SmoothScroll` — Lenis drives page scroll so parallax layers interpolate
  smoothly. It also intercepts in-page anchors.
- `Hero` — four layers mapping the same scroll progress to different travel
  distances (grid, glow, rings, copy).
- `Reveal` / `RevealGroup` — scroll-triggered fade + lift, fires once.
- `Magnetic` — pulls buttons toward the pointer.
- `CustomCursor` — dot + lagging ring, desktop pointers only.
- `ScrambleText` — decodes section labels when they scroll into view.

Every one of these checks `prefers-reduced-motion` and degrades to a static
layout when it's set.

## Before you deploy

1. **Wire up the contact form.** `src/app/api/contact/route.ts` currently
   validates and rate-limits the submission, then only logs it server-side.
   Plug in an email provider (Resend, Postmark, …) where the `TODO` is,
   otherwise messages go nowhere.
2. **Replace the placeholder content.** The four projects, the stats in the
   About section (`5+ years`, `30+ projects`, `12+ clients`) and both blog
   posts are written as examples — swap them for your real work.
3. **Fill in the real links.** `site.socials` in `src/data/site.ts` points at
   bare `github.com` / `linkedin.com` URLs, and `site.url` is a placeholder
   domain used for OG metadata.
4. Add an OG image at `src/app/opengraph-image.png` for link previews.

## Deploying

Push to GitHub and import the repo on Vercel — no configuration needed. If you
add the email provider from step 1, set its API key as an environment variable
in the Vercel dashboard.
