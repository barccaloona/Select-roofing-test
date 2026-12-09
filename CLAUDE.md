# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Use real brand assets where they exist. Do not improve or add to the design.
- If no reference image: design from scratch with high craft following the Style Guide below.
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed in this project's `node_modules` (run scripts from the project root).
- Sections below the hero fade in on scroll. A plain full-page screenshot shows them blank: scroll through the page first, or screenshot one section at a time.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Project Setup
- Multi-page static site: `index.html` plus service pages (`roofing.html`, `siding.html`, `gutters.html`, `windows.html`, `insulation.html`, `emergency.html`, `contact.html`).
- Shared styles live in `styles.css`. Page-specific styles go in that page's `<style>` block.
- `emergency.html` and `insulation.html` do not load `styles.css`; they carry their own copy of the shared rules. Keep those copies in sync when changing shared styles.
- Plain CSS, no Tailwind. Mobile-first responsive.

## Brand Assets
- Always check `brand_assets/` before designing. Logos are in `brand_assets/logos/`, photos in `brand_assets/images/`.
- Use real assets over placeholders. Prefer photos from actual jobs (before/after, crew, job sites) over stock-looking images.

## Style Guide
- **Color:** Navy is the brand (logo is a single deep navy). Tokens in `styles.css :root`: `--navy #355872`, `--navy-dark #243f55`, `--navy-mid #4a7494`, `--cream #f7f8f0`, `--charcoal #1e2428` (near-black navy for photo shading and headings), `--blue-light #9cd5ff` (small text on dark only). Navy fills are for the nav and footer; photo shading uses charcoal, never navy. Use at most one charcoal section per page; other sections are white. No tan or cream backgrounds. Do not add new accent colors. Red (`--red`) is reserved for the emergency page.
- **Type:** Playfair Display for headings (700, sentence case, slight negative tracking). Lato for body and UI. Body copy line-height around 1.6 to 1.7.
- **Caps:** No all-caps headings or titles. All caps is only allowed for small functional UI that echoes the logo's "ROOFING": nav links, footer column titles, breadcrumbs, form labels.
- **Buttons:** Two styles. `btn--primary` (solid cream with navy text, for dark backgrounds) and `btn--ghost` (outline, for dark backgrounds). `btn--navy` for the rare button on a light background. Sentence case, no glow, no gradients.
- **Headings:** No small eyebrow label above a heading. If a heading needs a label to make sense, rewrite the heading. Don't number items unless they are an actual sequence (like process steps).
- **Layout:** Left-align section headings and content by default. Centering is for the closing CTA band and short standalone moments, not every section.
- **Cards:** Prefer a real photo over an icon-in-a-circle. Avoid rows of identical icon cards.
- **Accent words:** Don't color or italicize a single word in a headline. The only exception is the italic *Select* in the homepage hero, which echoes the script logo.
- **Decoration:** No radial glow backgrounds, grain overlays, glowing shadows, or decorative lines flanking labels. Keep shadows soft and navy-tinted.
- **Motion:** Only animate `transform` and `opacity`. Never `transition-all`. Keep motion to hover feedback and the existing scroll fade-ins; don't add more.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states.

## Copy
- No em dashes anywhere. Use commas, colons or periods.
- Sentence case for headings and buttons.
- Prefer specifics (years, numbers, towns, warranty terms) over marketing phrases like "seamless", "peace of mind", "top-tier", "industry-leading".

## Hard Rules
- If a reference image is provided, match it. Do not add sections or "improve" it.
- Do not stop after one screenshot pass.
- Do not use `transition-all`.
