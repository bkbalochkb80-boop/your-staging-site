## Pasni — Sailing Through Time: full 3D-reactive rebuild

Rebuild the single-page site from scratch in the dark, cinematic, 3D-reactive style from `COMPLETE_WEBSITE_PROMPT.md`, using all uploaded photos and crediting the three Instagram photographers.

### Assets to upload to CDN
All via `lovable-assets` from `/mnt/user-uploads/`:
- `IMG_9247.jpg` → book cover
- `IMG_9859.jpg` → author (Badil Baloch)
- `IMG_7443_2.heic` → developer (converted to JPG)
- **`IMG_9892.jpg` → hero background** (Pasni aerial — "city of Golden Deserts & blue Beaches")
- `IMG_9888, 9889, 9890, 9891, 9893, 9894, 9895, 9896` → city gallery

Old `src/assets/*.jpg` (generated placeholder photos) will be deleted.

### Sections (single scroll)

1. **Sticky nav** — "Pasni" wordmark + anchor links (City · Book · Author · Developer)
2. **Hero (#book)** — Full-bleed `IMG_9892` with dark gradient + animated starfield canvas overlay. Headline "PASNI" (Instrument Serif, clip-reveal) + "Sailing Through Time" italic. Tagline "The city of Golden Deserts & blue Beaches." CTA "Get the Book" → mailto inquiry. Subtle 3D tilt on hero copy.
3. **City Gallery (#city)** — NEW section. Asymmetric grid of the 8 city photos with hover zoom + scroll fade-in. Caption pulled from `IMG_9891` ("Do Jamki, Pasni, Balochistan"). Below the grid: photo credits block — "Photography by" → @ilyas_allah_bakhsh · @hammal_peerjan · @shezad_muhammad_ali (linked to Instagram search).
4. **The Book** — Cover (3D reactive float, 4deg) + description from checklist + pull quote.
5. **What You'll Learn** — 5 outcomes from PRD with checkmark icons, staggered fade-in.
6. **About the Author (#author)** — Badil Baloch photo (3D reactive 6deg, circular) + bio + Instagram button.
7. **Web Developer (#developer)** — Baloch Khan KB photo (3D reactive 8deg) + "Vibe coder & tech enthusiast at Bahria University" + Instagram button. Purple `#5E0ED7` accent block.
8. **Footer** — Two Instagram CTAs (author + dev), photographer credits repeated, © year.

### Visual system

- **Background:** pure black `#000`
- **Text:** white + `white/40–80` opacity scale
- **Accent:** deep purple `#5E0ED7` (dev section + CTAs)
- **Type:** Instrument Serif (display, italic for emphasis) + Inter (body/nav, uppercase tracking-widest for labels). Loaded via `<link>` in `__root.tsx` (never via `@import` in styles.css — Tailwind v4 build breaks on remote `@import`).
- **3D reactive engine:** root `mousemove` → sets `--mx`/`--my` CSS vars on `:root`. `.reactive-3d` class applies `perspective(1000px) rotateX/Y` with per-element `--intensity`. Disabled under `@media (pointer: coarse)`.
- **Starfield:** canvas with ~120 drifting white particles behind hero.
- **Motion:** IntersectionObserver-driven fade/slide-in for sections; hover scale on images and buttons.
- **Responsive:** mobile-first; nav collapses to hamburger; grid → single column; type scales with `clamp()`.

### Files touched
- `src/styles.css` — replace editorial palette with black/purple system + `.reactive-3d` utility + `@theme` tokens for Instrument Serif / Inter.
- `src/routes/__root.tsx` — swap Google Font links to Instrument Serif + Inter; update meta.
- `src/routes/index.tsx` — full rewrite (hero, gallery, book, learn, author, developer, footer + starfield canvas + 3D engine).
- `src/assets/` — add 12 new `.asset.json` pointers; remove old `hero-pasni.jpg`, `gallery-*.jpg`, `book-cover.jpg`.

### Out of scope (per your earlier decisions)
- No videos (the PRD calls for hero/feature videos but you haven't supplied any — using stills + starfield instead). If you later send MP4s I can drop them in.
- No purchase checkout — "Get the Book" opens an email inquiry.
- No contact form.
