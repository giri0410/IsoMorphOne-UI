# Isomorph One: logo and brand guidelines

Version 1.0, December 2026. These rules cover the logo, colour and type used on the website (`src/components/brand/Logo.tsx`, `src/styles/tokens.css`). If the code and this document ever disagree, fix whichever is wrong and update both.

![Horizontal lockup](logo/png/isomorph-one-lockup-horizontal-light.png)

---

## 1. The idea behind the mark

Isomorph One is a complete quant fund that runs **inside the client's own broker account**. The logo tells that story in one shape, the **Iso Pod**:

| Part | What it means |
|---|---|
| **The isometric cube** | The "pod": one complete fund in a box. Its isometric drawing plays on the *Iso* in the name. Its three visible faces echo the three trading sessions (NSE day, MCX evening, long-term core). |
| **The gold line starts at the lowest joint** | Seed capital. A client starts small, from ₹1 Lakh, at the bottom of the pod. |
| **The line climbs across the front face and never leaves the cube** | Zero custody. The money never leaves the client's own account. The single small dip says risk is controlled, not hidden. |
| **The line ends on the highest joint with a larger dot** | The high-water mark. It also matches the fee model: performance fees are charged only above the previous peak. |
| **Dotted joints** | The pod is built from connected parts: nine strategies, one portfolio. Only the two joints the line touches are gold, so the eye follows the climb. |

## 2. Logo versions

| Version | Use it for | Files |
|---|---|---|
| **Horizontal lockup** (primary) | Website header, documents, email signatures, slides | `isomorph-one-lockup-horizontal-*.svg / .png` |
| **Stacked lockup** | Social avatars with space, app-store art, title slides | `isomorph-one-lockup-stacked-*.svg / .png` |
| **Mark, detailed** (dotted joints) | Any mark shown at **40 px or larger** | `isopod-mark-detailed-*.svg / .png` |
| **Mark, compact** (no dots, bolder line) | Marks **below 40 px**: favicon, tiny badges | `isopod-mark-compact-*.svg / .png` |
| **App icon** | Phone home screen, PWA, social profile picture | `app-icon-navy.svg / .png` |

Each version comes in four colourways:

| Colourway | Background | Cube | Growth line | Wordmark |
|---|---|---|---|---|
| `light` (default) | Ivory `#FAF8F3` or white | Navy 900 | Gold 600 `#B4862A` | "Isomorph" Navy 900, "One" Gold 700 |
| `dark` (reversed) | Navy 900 `#0B1B3A` | Gold 100 `#F5EACB` | Gold 500 `#D4A537` | "Isomorph" Ivory, "One" Gold 500 |
| `mono-navy` | Light, single-colour print | Navy 900 | Navy 900 | Navy 900 |
| `mono-white` | Photos or dark single-colour | White | White | White |

| | |
|---|---|
| ![Mark detailed light](logo/png/isopod-mark-detailed-light.png) | ![Mark detailed dark](logo/png/isopod-mark-detailed-dark.png) |
| Detailed mark, light | Detailed mark, dark |
| ![Mark compact light](logo/png/isopod-mark-compact-light.png) | ![App icon](logo/png/app-icon-navy.png) |
| Compact mark, light | App icon |

![Stacked lockup, dark](logo/png/isomorph-one-lockup-stacked-dark.png)

## 3. Construction

- **Grid:** the mark is drawn on a 64 × 64 grid (see the SVG `viewBox`). The cube's vertices are at (32,8), (52,19.5), (52,42.5), (32,54), (12,42.5), (12,19.5), with the centre joint at (32,31).
- **Strokes (detailed):** cube 2.4, growth line 2.6, joint dots r 2.6, start dot r 3.2, peak dot r 4. Each dot has a 1.2 ring in the background colour, so dots stay separate from the lines.
- **Strokes (compact):** cube 2.2, growth line 3.6, peak dot r 4.2, no joint dots. The line is heavier than the cube so the climb still reads at 16 px.
- **Wordmark:** Sora. "Isomorph" in SemiBold 600, "One" in Light 300. Letter-spacing −0.02em.
- **Proportions in the lockup:**
  - Wordmark font size = **50% of the mark height**. The website uses a 52 px mark with a 26 px wordmark.
  - Gap between mark and wordmark = **10 px at 52 px** (about 1/5 of the mark).
  - The wordmark is vertically centred on the mark.

## 4. Clear space and minimum size

- **Clear space:** keep **half the mark's height** empty on every side. Nothing else (text, edges, other logos) may enter it.
- **Minimum sizes on screen:**
  - Lockup: 32 px mark. The website header uses 52 px, and 44 px on phones narrower than 380 px.
  - Detailed mark alone: 40 px. Below that, switch to the compact mark.
  - Compact mark: 16 px (favicon).
- **Print:** lockup at least 12 mm wide for the mark-plus-wordmark.

## 5. Don'ts

- Don't change the weight of "One" to bold, or make "Isomorph" light.
- Don't stretch, skew, rotate or re-draw the cube.
- Don't recolour the growth line in anything other than gold (or the mono colour in mono versions).
- Don't use profit green or loss red anywhere in the logo.
- Don't add shadows, gradients, outlines or glows to the logo.
- Don't place the logo on the gold gradient or on busy photos without a solid panel.
- Don't use the detailed mark below 40 px. Its dots fill in.
- Don't add "QuantPod OS" or any other descriptor under the lockup on the website. Use it only in investor and product documents, and only with marks of 48 px and up.

## 6. Colour

The brand is **Navy × Gold**: navy says trust and stability; gold says wealth and growth, and has strong cultural meaning in India as a store of value.

### Proportions

**60% Ivory** backgrounds, **30% Navy** text and dark sections, **10% Gold** only for the growth line, key numbers and the main call to action.

### Scales

| Token | Hex | Use |
|---|---|---|
| `--navy-50` | `#EEF2F8` | Tints, hover fills |
| `--navy-100` | `#D9E1EE` | Lines on dark panels |
| `--navy-200` | `#B3C2DB` | Inactive arcs, disabled |
| `--navy-300` | `#8399BF` | Muted text on dark, background dots |
| `--navy-400` | `#546E9E` | |
| `--navy-500` | `#34507F` | Muted text on light |
| `--navy-600` | `#253D66` | |
| `--navy-700` | `#1A2E51` | Strategy-group labels |
| `--navy-800` | `#13233F` | Raised panels on navy |
| `--navy-900` | `#0B1B3A` | **Brand navy**: text, header buttons, dark sections |
| `--navy-950` | `#060F22` | Deepest panels |
| `--gold-50` | `#FBF6E9` | Gold tints |
| `--gold-100` | `#F5EACB` | Cube on dark |
| `--gold-500` | `#D4A537` | **Brand gold**: primary button, accents on dark |
| `--gold-600` | `#B4862A` | Growth line on light |
| `--gold-700` | `#8E6822` | **Gold text on light backgrounds** (passes 4.5:1) |
| `--ivory` | `#FAF8F3` | Page background |
| `--sand` | `#F3EFE5` | Alternate section band |
| `--line` | `#E7E0CF` | Borders and dividers |

### Market colours (fixed, never brand colours)

| Token | Hex | Use |
|---|---|---|
| `--profit` | `#15803D` | Gains on light |
| `--profit-on-dark` | `#4ADE80` | Gains on navy |
| `--loss` | `#B91C1C` | Losses on light |
| `--loss-on-dark` | `#F87171` | Losses on navy |
| `--info` | `#0EA5E9` | Information and warnings. Never amber, so warnings are not confused with gold. |

Rule: gold text on light backgrounds always uses **Gold 700**; Gold 500 is for fills, and text only on navy.

## 7. Typography

| Family | Role | Weights |
|---|---|---|
| **Sora** | Logo, headings | 600 headings, 300 for "One" |
| **Inter** | Body text, UI, buttons | 400, 500, 600 |
| **JetBrains Mono** | Numbers: prices, P&L, percentages, times | 500 |

**Type scale (web):**

| Token | Size |
|---|---|
| Display | `clamp(42px, 5.4vw, 76px)` |
| H1 | `clamp(34px, 4.4vw, 54px)` |
| H2 | `clamp(30px, 3.4vw, 42px)` |
| H3 | 22px |
| Lead | 18px |
| Body | 16px |
| Small | 14px |
| Micro | 13px |

**Headings:** sentence case with tight tracking (−0.03em).

**Numbers:** always in Indian format (₹1,14,800; ₹1.79L; ₹2.56 Cr) and in the mono face so columns line up.

**Why Sora:** it is geometric and slightly wide, with even, round letters; its "o" shares the cube's calm geometry, and it holds up from 16 px nav text to billboards. Three alternatives were considered:
- Manrope: runner-up, but too narrow.
- Plus Jakarta Sans: too lifestyle.
- Space Grotesk: the first draft, but it read as a developer tool.

## 8. Using the logo in code

```tsx
import { Logo, LogoMark, Wordmark } from '@/components/brand/Logo';

<Logo />                                 // header: 52 px detailed mark + 26 px wordmark, links to #top
<Logo tone="dark" size={40} />           // footer / navy panels
<LogoMark size={24} variant="compact" /> // anything under 40 px
```

## 9. File index

All files are in `UX/brand/logo/`. SVGs are the masters; PNGs are 2× (lockups) or 8× (marks) renders with transparent backgrounds, except the dark and mono-white versions, which include their navy background.

The lockup SVGs set the wordmark as live text in Sora. Open them with Sora installed (free from Google Fonts), or use the PNGs. For print, outline the text in a vector editor first.
