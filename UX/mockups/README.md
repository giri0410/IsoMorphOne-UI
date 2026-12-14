# Mockups

## `screenshots/`

Captured from the running site (`npm run dev`), Chrome, December 2026.

- **`desktop/`:** 1440 × 900, one shot per section (`01-top` … `09-faq`), plus:
  - `01b-hero-pointer-ring.png`: the hero with the pointer ring active.
  - `00-full-page.png`: the whole page at half scale.
- **`mobile/`:** 390 × 844 at 2× pixel density, the same sections.

## `canvas/`

The source files of the design canvas ("Isomorph One — logo concepts", made with the Claude Design canvas). Each `.dc.html` file is one artboard; `canvas.json` is the board layout.

| File | Page | What it is |
|---|---|---|
| `Main.dc.html` | Brand | Round 1: four logo directions |
| `Colors.dc.html` | Brand | Round 2: five colour palettes |
| `Duo.dc.html` | Brand | Round 2: eight two-colour pairs |
| `Brand.dc.html` | Brand | Final mark, growth-line story, small sizes, palette |
| `Logo.dc.html` | Brand | Final logo, font choice, versions, construction rules |
| `Home.dc.html` | Website | Hero (with the interactive dot field), steps, safety, pricing, FAQ, CTA |
| `LivePod.dc.html` | Website | Live pod demo |
| `Engine.dc.html` | Website | How it trades |
| `Lab.dc.html` | Website | Fair fills and technology |
| `Investors.dc.html` | Website | For investors |
| `Ritual.dc.html` | Website | Daily check-in |
| `Nav.dc.html`, `Footer.dc.html` | Website | Shared header and footer components |

The website boards were synced with the React code in December 2026. On the real site these screens are sections of one landing page; on the canvas each is its own artboard so they can be reviewed side by side.

These files need the canvas runtime (`support.js`), so they don't open on their own in a browser. View them in the canvas, or use the screenshots.
