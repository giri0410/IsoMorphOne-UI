# Design system

Tokens are in `src/styles/tokens.css`, utilities in `src/styles/global.css`, components in `src/components/`. Colour and type rules are in [`../brand/logo-guidelines.md`](../brand/logo-guidelines.md).

## Layout

| Token | Value | Notes |
|---|---|---|
| `--container` | 1680px | Widened twice from 1200px so dashboards and comparisons have room |
| `--gutter` | `clamp(20px, 4vw, 64px)` | Side padding |
| `--section-y` | 96px | Vertical rhythm between sections |
| Header breakpoint | 1240px | Three-column header above, Menu button below |
| Phone breakpoint | 380px | Logo shrinks to 44px |

**Bands:** sections alternate between Ivory (default), `.band--sand` (Live pod, Investors) and `.band--navy` (Fair fills), so long scrolls have landmarks.

## Shape and depth

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 10px | Pills, small buttons |
| `--radius-md` | 16px | Cards |
| `--radius-lg` | 20px | Panels |
| `--radius-xl` | 24px | Hero ledger, phone frame |
| `--shadow-pod` | `0 30px 60px -30px rgba(11,27,58,.55)` | Only for the hero ledger and the phone. Everything else is flat with 1px `--line` borders. |
| `--focus` | 2px ivory + 2px gold ring | Every focusable element |

## Components

| Component | File | Purpose |
|---|---|---|
| `Logo`, `LogoMark`, `Wordmark` | `brand/Logo.tsx` | The brand lockup (see the guidelines) |
| `SiteHeader` | `layout/SiteHeader.tsx` | Sticky header, scroll-spy, mobile menu |
| `SiteFooter` | `layout/SiteFooter.tsx` | Links and risk statement |
| `Button`, `LinkButton` | `ui/Button.tsx` | variants `gold`, `primary` (navy), `outline`, `outlineOnDark`, `quiet`, `danger`; sizes `sm`, `md`, `lg` |
| `SegmentedControl` | `ui/SegmentedControl.tsx` | Tabs and toggles (1y/3y, scenarios, sessions) |
| `Card` | `ui/Card.tsx` | Bordered content block |
| `SectionHeading` | `ui/SectionHeading.tsx` | Kicker, title, lead |
| `StatusPill` | `ui/StatusPill.tsx` | Live and paused states with a dot |
| `ProgressBar` | `ui/ProgressBar.tsx` | Loss-limit use, capacity |
| `RangeField` | `ui/RangeField.tsx` | Labelled slider with live value (investor simulator) |
| `EquityChart` | `ui/EquityChart.tsx` | Pod vs Nifty 500 line chart |
| `InspectableChart` | `ui/InspectableChart.tsx` | Chart with y/x labels, end dots, hover, touch and arrow-key readout |
| `PhoneFrame` | `ui/PhoneFrame.tsx` | WhatsApp, broker and app screens for Daily check-in |
| `CtaBanner` | `ui/CtaBanner.tsx` | Closing call to action |
| `ParticleField` | `ui/ParticleField.tsx` | Interactive dot background in the hero |
| `Icon` | `ui/Icon.tsx` | Inline stroke icons |

## Button hierarchy

1. **`gold`:** one per view. The main conversion action: "Start with ₹1 Lakh".
2. **`primary` (navy):** header CTA and actions on light cards.
3. **`outline` / `outlineOnDark`:** secondary actions: "See a live pod", "Open the live demo".
4. **`quiet`:** low-stakes toggles: "Pause trading".
5. **`danger`:** stop actions only, such as "Test emergency stop".

Button labels say exactly what happens ("Run the 100-client test", "Open the investor deck"), never "Submit" or "Learn more".

## Data display rules

- Numbers use JetBrains Mono and Indian grouping (`inr`, `signedInr`, `compactInr` in `src/lib/format.ts`).
- Profit is always green and loss always red; gold marks **savings and highlights**, never P&L direction.
- Every backtested figure carries a nearby note that it is a model, not a promise.
