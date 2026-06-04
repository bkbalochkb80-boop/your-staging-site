## Pasni, Sailing Through Time — Book Showcase Site

A single long-scroll landing page, minimal and image-led, in the spirit of truestaging.co.uk: lots of whitespace, large full-bleed photography, clean sans-serif typography, restrained motion, sticky top nav with anchor links.

### Page sections (top to bottom)

1. **Sticky top nav** — Book title (left), anchor links: City · Book · About · Contact
2. **Hero** — Full-bleed image of Pasni, large title "Pasni — Sailing Through Time", short tagline, subtle scroll cue
3. **Intro / About the city** — Short paragraph about Pasni (coastal town, Balochistan, fishing harbour, history)
4. **City Preview gallery** — Editorial photo grid of Pasni (sea, boats, streets, people, landscape) — mix of large and small tiles, like truestaging's portfolio
5. **The Book** — Cover image alongside description: what it covers, why it was made, who it's for. Pull quotes / chapter teaser
6. **About the author** — Portrait + short bio
7. **Inquiry / Contact** — Email, phone, social handles. No form — just contact details with copy-to-clipboard
8. **Footer** — Book title, year, simple credits

### Visual direction

- Palette: off-white background, deep charcoal text, single warm accent (sandy/sea-tone) — neutral editorial like truestaging
- Type: clean sans-serif (Inter or similar) for body; slightly heavier sans display for headings. Generous line-height
- Layout: wide max-width container (~1280px), large vertical rhythm between sections
- Motion: subtle fade/slide-in on scroll, smooth scroll for anchor links — nothing flashy
- Imagery: full-bleed hero, asymmetric editorial grid for gallery

### Content needed from you

To replace placeholders, I'll need:
- ~10–15 photos of Pasni (hero + gallery)
- Book cover image
- Author photo + short bio (2–3 sentences)
- Short "About the city" paragraph (2–4 sentences)
- Book description (3–5 sentences) + optional pull quote
- Contact details: email, phone, social links

If you don't have everything yet, I'll use tasteful placeholders you can swap later.

### Technical notes

- TanStack Start, single route `/` with anchor sections (you confirmed one-page scroll)
- Tailwind v4 with semantic tokens defined in `src/styles.css` (no hardcoded colors)
- Smooth-scroll anchor navigation
- SEO: proper `<title>`, meta description, og tags on the index route
- Responsive: mobile-first, hamburger nav on small screens
- No backend, no database, no forms — fully static

### Out of scope (can be added later)

- E-commerce / Stripe checkout
- Contact form with email delivery
- CMS for editing content without code
- Multi-language support
