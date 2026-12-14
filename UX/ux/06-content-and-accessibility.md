# Content guidelines and accessibility

## Voice

Isomorph One explains a complicated product to people trusting it with their savings. The voice is **plain, specific and calm**.

| Do | Don't |
|---|---|
| "Trading stops for the day once your account is down 2%." | "Advanced risk management keeps you safe." |
| "Your money stays in your Dhan, Zerodha or Upstox account." | "Non-custodial architecture." |
| "Skipped RELIANCE. Buying was too weak to trust." | "Signal filtered by ML model." |
| "₹799 a month. Pause any time." | "Affordable plans for everyone!" |
| "Run the 100-client test" | "Learn more" |

## Rules

1. **Sentence case** everywhere, including buttons and headings.
2. **Name the real thing:** brokers by name, times in IST 24-hour format, amounts in ₹ with Indian grouping (₹1,00,000; ₹1.79L; ₹2.56 Cr).
3. **Every trade has a reason** in one sentence, including trades that were skipped.
4. **Numbers come with context:** a return is shown next to the Nifty 500; a backtest says it is a model.
5. **One job per sentence.** No filler, no exclamation marks.
6. **Actions keep their names** through a flow: "Start with ₹1 Lakh" on the hero, the header and pricing.

## Compliance wording (must be reviewed before launch)

- Past or expected returns: governed by `showReturns` in `src/data/hero.ts`.
- "Audited", "NSE-empanelled (NSE/INSP/77559)": need written confirmation.
- Charts: "a backtested model, not a promise of future returns."

## Accessibility checklist (WCAG 2.2 AA)

| Area | How it is met |
|---|---|
| Contrast | Body text navy 900 on ivory (well above 4.5:1). Gold text on light uses Gold 700 `#8E6822`. Muted text uses navy 500. |
| Not colour alone | Profit and loss always show a sign (+/−) as well as colour |
| Keyboard | Skip link to main content; all controls are real `<button>`, `<a>` or `<input>`; the chart supports arrow keys; visible gold focus ring (`--focus`) |
| Structure | One `h1`; every section has an `h2` with `aria-labelledby`; landmarks for header, main and footer |
| Screen readers | Decorative SVGs and the dot field are `aria-hidden`; the logo link is labelled "Isomorph One, back to top"; charts have text equivalents in nearby numbers |
| Motion | `prefers-reduced-motion` stops the dot field and chart draw-in |
| Touch | Targets at least 44px; the chart works with touch |
| Zoom and reflow | Fluid type with `clamp()`; layouts stack at phone width with no horizontal scroll |
