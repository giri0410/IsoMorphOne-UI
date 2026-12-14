# Isomorph One — marketing site

> Live site: https://giri0410.github.io/IsoMorphOne-UI/ (deployed by `.github/workflows/deploy.yml` on every push to `main`).
>
> Design files, logo guidelines and the UX case study are in [`UX/`](UX/README.md).

React 18 + TypeScript + Vite, as a single landing page. CSS Modules with shared design tokens. No UI library and no router.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Node 18+ is required. The build is a single static page (`dist/`), so it can be hosted anywhere with no rewrites.

## One landing page

Everything is on one page. The header links jump to sections by anchor, and the active link follows your scroll (`lib/useActiveSection.ts`).

| Anchor | Component | What it covers |
|---|---|---|
| `#top` | `pages/LandingPage.tsx` | Hero (headline, price note, proof row, brokers, pod ledger), three steps |
| `#live-pod` | `sections/LivePodSection.tsx` | Client dashboard demo: capital tiers, P&L, chart, positions, signal feed, pause |
| `#how-it-trades` | `sections/HowItTradesSection.tsx` | Key facts, 24-hour session clock, the four strategy groups, AI explanations |
| `#safety` | `sections/SafetySection.tsx` | The four safety promises |
| `#fair-fills` | `sections/FairFillsSection.tsx` | 100-client fill test, order route, capacity, fleet status, emergency stop |
| `#daily-check-in` | `sections/DailyCheckInSection.tsx` | The 08:15 → 00:05 day on a phone mock-up, plus three what-if scenarios (late check-in, margin short, manual sell) |
| `#pricing` | `sections/PlanFinder.tsx` | Capital picker with plan, price and loss limit |
| `#investors` | `sections/InvestorsSection.tsx` | Growth path and revenue simulator |
| `#faq` | `sections/Faq.tsx` | Common questions |

Section ids live in `data/routes.ts`. If you rename one, change it there and in the section's `<section id>`.

## Structure

```
src/
  styles/       tokens.css (colours, type, spacing, 1680px container) + global.css (layout utilities)
  components/
    brand/      Logo (dotted Iso Pod + wordmark), LogoMark, Wordmark
    layout/     Layout, SiteHeader (anchor nav, scroll-spy, mobile menu), SiteFooter
    ui/         Button/LinkButton, SegmentedControl, Card, SectionHeading, ProgressBar,
                EquityChart, InspectableChart, ParticleField, StatusPill, RangeField,
                PhoneFrame, CtaBanner, Icon
  sections/     One component per landing-page section (see table above)
  pages/        LandingPage composes the sections in order
  data/         All copy and numbers, typed. Edit content here, not in components
  lib/          format.ts (₹ / lakh / crore / bps), useActiveSection
```

Rules the code follows:

- **Content lives in `src/data/`.** Sections only lay it out, so marketing can change figures without touching JSX. Replace these files with API calls when the backend is ready.
- **Design tokens only.** Use `var(--navy-900)`, `var(--gold-500)` and the rest from `tokens.css`; avoid raw hex in components. Gold text on light backgrounds uses `--gold-700` for contrast.
- **Numbers use `.num`** (JetBrains Mono, tabular figures). Headings use Sora and body text uses Inter. Fonts load from Google Fonts in `index.html`.
- **Profit/loss colours** (`--profit`, `--loss`) are fixed and never re-themed.
- **Accessibility:**
  - one `h1` (the hero), with an `h2` per section;
  - buttons for actions, links for navigation;
  - `aria-pressed` and `role="tab"` on toggles, and `aria-live` on panels that change;
  - visible focus rings, `prefers-reduced-motion` respected, and a skip link.

## Hero background

`components/ui/ParticleField.tsx` draws the hero's interactive background on a canvas, with no animation library:
- **Behaviour:** dots gather into a gold ring around the pointer and grow slightly.
- **Tuning:** `spacing`, `ringRadius` and `reach` props.
- **Performance:** it pauses when off-screen or when the tab is hidden.
- **Reduced motion:** it shows a still field.
- **Content stays usable:** it listens on its parent element, so the content on top still works.

## Logo usage

- **`<Logo>`:** the header and footer lockup. It uses the detailed, dotted Iso Pod mark at 52px.
- **`variant="detailed"`:** the default; use it at 40px and up.
- **`<LogoMark variant="compact">`:** for spaces under 40px. It has a thicker growth line and no joint dots.
- **`tone="dark"`:** use on navy backgrounds.
- **`public/favicon.svg`:** the 32px icon.

## Still to confirm (marked `TODO` in code)

- **`data/strategies.ts` (key facts):** "audited 3-year backtest" and "NSE-empanelled (NSE/INSP/77559)" are taken from the current site. Confirm both are accurate before launch.
- **`data/investors.ts`:** the deck button points to `public/isomorph-one-investor-deck.pdf`. Add that file, or change `investorDeckUrl` to the hosted deck.
- **`data/tiers.ts`:** "6 of 9 strategies" on the ₹5 Lakh plan is an estimate.
- **Fair fills test:** all three example signals use the same simulated fills; only the label changes.
- **`data/hero.ts`:** the hero shows the +114.8% 3-year backtest. SEBI's retail algo rules restrict advertising past or expected returns, so get compliance sign-off. If it is not cleared, set `showReturns = false` and the proof row shows "9 strategies across 3 markets" instead. The same figure also appears in the hero panel and the Live pod section.
- **`data/performance.ts`:** the chart curves are illustrative. The 1-year figures (+35.4%) are not from the backtest export.
- **`data/tiers.ts`:**
  - Which strategies unlock at ₹5 Lakh and ₹20 Lakh.
  - Whether the 2% daily loss limit applies to every tier.
  - Whether the 8% hurdle applies.
- **`data/investors.ts`:** the 6-month and Year 2 client counts are placeholders. Year 1 reproduces the current deck (₹66.15 Cr linked, 96% margin, ₹2.56 Cr surplus).
- **Live pod:** tiers above ₹1 Lakh scale the ₹1 Lakh numbers linearly.
- **Daily check-in:** the WhatsApp and broker screens are generic stand-ins, not real app UI.
- **Call-to-action targets:** "Start with ₹1 Lakh" and "Talk to us" jump to `#pricing` and `#daily-check-in` for now. Point them at real sign-up or contact flows.
