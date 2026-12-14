# Case study: Isomorph One, brand and landing page

**Product:** Isomorph One (QuantPod OS) by Isomorph Quant Labs, an automated quant fund that trades inside each client's own broker account in India.
**Scope:** brand identity (logo, colour, type), UX strategy, UI design, an interactive prototype, and a production-ready React front end.
**Timeline:** December 2026.
**Deliverables:** the logo system and guidelines, a design canvas with 13 boards, and a React + TypeScript site handed to developers.

![Hero](mockups/screenshots/desktop/01b-hero-pointer-ring.png)

---

## 1. The challenge

Algo trading in India has a trust problem. Retail investors have been burned by tip channels, "guaranteed return" apps and platforms that hold their money. Isomorph One's whole proposition is the opposite:

- **Zero custody:** the money never leaves the client's Dhan, Zerodha or Upstox account.
- **Nine tested strategies** across NSE, BSE and MCX, from ₹1 Lakh at ₹799 a month.
- **Hard limits and plain English:** a 2% daily loss limit, and every trade (including skipped ones) explained in one sentence.

The existing demo site said this, but it **looked like a generic fintech template**, and the brand had no mark that carried the story. The product also has to serve two very different buyers at once: a ₹799-a-month first-time investor and a ₹5 Crore family office.

**Goal:** a brand and a single landing page that make a sceptical visitor understand **what it is, where their money lives and why it is safe** within five seconds, and then let them try it.

## 2. Users

Four proto-personas guided the work (details in [`ux/01-personas.md`](ux/01-personas.md)):

| Persona | Capital | Main fear | What wins them |
|---|---|---|---|
| Arjun, first-time quant investor | ₹1 Lakh | "Can it take my money?" | ₹0 custody, 2% limit, ₹799 a month |
| Meera, growing investor | ₹5–20 Lakh | "Tax and missed days" | Plan finder, tax pack, check-in scenarios |
| Mr. Rao, HNI / family office | ₹50 Lakh – ₹5 Cr | "Will large orders move the price?" | Fair fills, capacity, high-water-mark fees |
| Priya, investor / analyst | | "Is this a real business?" | Simulator, unit economics, deck |

## 3. Process

```mermaid
flowchart LR
  A["Brand: 4 logo directions"] --> B["Colour: 5 palettes, 8 pairs"]
  B --> C["Final mark + small-size version"]
  C --> D["Prototype: 6 screens on a design canvas"]
  D --> E["React code: reusable components"]
  E --> F["UX review of the hero"]
  F --> G["Content audit vs existing site"]
  G --> H["Hero interaction"]
  H --> I["Canvas synced back to code"]
```

The work moved between design and code several times. Each round of feedback (a single page instead of separate pages, a wider layout, a bigger logo, a centred nav, copy that matched the existing site) was applied to the code first, and then the mockups were brought back in line, so the design file and the product never drift apart.

## 4. Brand identity

### 4.1 Exploring the mark

Four directions, each telling the story from a different angle ([`research/02-brand-exploration.md`](research/02-brand-exploration.md)):

1. **Nine-Engine Grid:** product-led, but tied to one number.
2. **Twin Candle:** explains "isomorph" (same form), but candles are a cliché.
3. **24h Orbit:** shows "always on", but is unreadable at 16 px.
4. **Iso Pod:** an isometric cube as the "pod", a complete fund in a box. **Chosen.**

### 4.2 The Iso Pod

![Logo](brand/logo/png/isomorph-one-lockup-horizontal-light.png)

A gold equity curve climbs across the cube's front face:
- **Starts at the lowest joint:** seed capital, from ₹1 Lakh.
- **Stays inside the cube:** zero custody; the one dip says risk is controlled, not hidden.
- **Ends on the highest joint:** the high-water mark, which is also where performance fees start.

The dotted joints show a pod built from connected parts: nine strategies, one portfolio.

**The small-size problem.** At 32 and 16 px the climb disappeared. The fix was a **compact** version with a heavier gold line and no dots.
- First rule: detailed mark from 96 px.
- Later changed to **detailed from 40 px**, so the website header could show the dotted mark at 52 px.

### 4.3 Colour: Navy × Gold

Five palettes and eight two-colour pairs were tested against four constraints: trust, standing apart from Indian brokers (Zerodha blue, Groww green, Upstox purple), never colliding with profit green or loss red, and serving both retail and HNI buyers.

**Navy × Gold** won:
- Navy carries the trust of blue.
- Gold carries private-wealth signals and strong cultural meaning in India.
- Neither can be mistaken for a P&L colour.

**Proportions:** 60% Ivory, 30% Navy, 10% Gold. Gold text on light always uses Gold 700 for contrast.

### 4.4 Type

**Sora** for the logo and headings: geometric, wide, calm, like the cube. **Inter** for body text. **JetBrains Mono** for every number, so prices and P&L line up.

Full rules: [`brand/logo-guidelines.md`](brand/logo-guidelines.md).

## 5. UX decisions

### 5.1 One page, not six

The first prototype had six pages: Home, Live pod, How it trades, Fair fills, Investors and Daily check-in. A visitor deciding whether to trust an algo needs one continuous argument, so the final site is **one landing page** with anchors and a scroll-spy header ([`ux/02-information-architecture.md`](ux/02-information-architecture.md)).

The order follows the visitor's questions:

> What is it? → Does it work? → What would it look like with my money? → What does it do all day? → Can I lose everything? → Is it fair at scale? → What do I do each day? → What does it cost? → Is it a good company? → What else?

### 5.2 The hero

The first headline, *"Your own quant fund, trading inside your own broker account"*, was elegant but abstract: "your own quant fund" sounds like something you must build.

The final headline names **what, how much and where** at once:

> **A 9-strategy quant fund that trades inside your own broker account.**

The rest of the hero:
- **Subline:** names the markets, the ₹1 Lakh entry and the brokers.
- **Buttons:** one gold primary (*Start with ₹1 Lakh*) and one outline secondary (*See a live pod*).
- **Price reassurance:** *₹799 a month. Pause any time.*, directly under the buttons.
- **Proof row:** +114.8% backtest vs Nifty 500 +35.0%, ₹0 held by us, 2% daily loss limit.
- **Right side:** a navy "What your pod did today" ledger shows a real-looking day: bought, skipped (and what that saved), closed.

### 5.3 Content parity with the existing site

The new visuals were stronger, but the old site's copy was more direct. A section-by-section audit ([`research/01-existing-site-audit.md`](research/01-existing-site-audit.md)) brought the best of it back. Examples:
- *"Plain-English AI signals. Included from ₹799 a month."*
- A post-tax line on the profit card.
- *"Cash stocks only"* reassurance under ₹5 Lakh.
- A live IST clock on the sessions.
- Four daily-check-in scenarios.
- The investor deck and unit economics.
- The closing line *"9 battle-tested strategies. Zero custody. Built for India's next 100,000 quant investors."*

### 5.4 Let people try it

Trust comes from touching the thing, so every section after the hero has something to try:

| Section | Interaction |
|---|---|
| Live pod | Change capital; hover, touch or use arrow keys on the chart; filter signals; pause trading |
| How it trades | Session dial with the current IST time and a Live tag |
| Fair fills | Pick a signal, run the 100-client test, trigger an emergency stop |
| Daily check-in | Four scenarios stepped through on a phone |
| Pricing | Plan finder across seven capital levels |
| Investors | Revenue simulator with stage presets |

| | |
|---|---|
| ![Live pod](mockups/screenshots/desktop/02-live-pod.png) | ![How it trades](mockups/screenshots/desktop/03-how-it-trades.png) |
| ![Fair fills](mockups/screenshots/desktop/05-fair-fills.png) | ![Daily check-in](mockups/screenshots/desktop/06-daily-check-in.png) |

### 5.5 The hero interaction

The hero background is a field of faint navy dots that gather into a **gold ring around the pointer**. It is inspired by antigravity.google but uses the brand's own vocabulary: the dots are the logo's joints, and the ring turns gold like the growth line.

It was tuned with the client over three rounds:
1. Dashes.
2. A bigger ring, with fainter marks.
3. Dots, spaced 46 px apart.

It is plain canvas with no animation library, and runs at about 56 fps. It pauses off-screen and respects reduced motion ([`ux/05-interaction-specs.md`](ux/05-interaction-specs.md)).

### 5.6 Wider, calmer layout

The container grew from 1200 to **1680 px** in two steps, so charts, comparisons and the phone sit side by side. Other layout changes:
- **Header:** three columns (logo | centred nav | actions) with a 52 px logo and 16.5 px nav text.
- **Phones:** below 1240 px it collapses to a Menu button.
- **Section bands:** alternate ivory, sand and navy, so the long scroll has landmarks.

## 6. Design system and hand-off

- **Tokens:** `tokens.css` (colour, type, space, radius, focus).
- **Components:** 16 reusable ones: buttons, segmented controls, charts, phone frame, particle field and more ([`ux/04-design-system.md`](ux/04-design-system.md)).
- **Content:** all copy and numbers live in `src/data/*.ts`, so marketing and compliance changes never touch layout.
- **Compliance:** risky claims are flagged in code with `TODO(compliance)`, and a `showReturns` switch hides return figures if SEBI review requires it.
- **Accessibility:**
  - Visible gold focus rings and a skip link.
  - Real buttons and links.
  - Keyboard-operable charts.
  - AA contrast.
  - Reduced-motion support.
  - 44 px touch targets.

  Details: [`ux/06-content-and-accessibility.md`](ux/06-content-and-accessibility.md).
- **Design canvas:** kept in sync with the code (`mockups/canvas/`), so designers and developers look at the same thing.

## 7. Responsive

| | |
|---|---|
| ![Mobile hero](mockups/screenshots/mobile/01-top.png) | ![Mobile live pod](mockups/screenshots/mobile/02-live-pod.png) |

## 8. Outcomes

- **A brand that carries the business model:** seed capital, zero custody and the high-water mark are all in one mark, legible from 16 px to a billboard.
- **A five-second hero:** what, how much, where, proof and price are all above the fold.
- **One continuous story:** six prototype pages became one page with eleven sections, ordered by the visitor's questions.
- **Developer-ready:** React 18 + TypeScript + Vite, strict types, a token system, content separated from layout, and a passing production build.

**To measure after launch:**
- Hero click-through to *Start with ₹1 Lakh* and *See a live pod*.
- Live pod engagement: capital changes and chart inspection.
- Scroll depth to Pricing.
- FAQ opens, as a signal of which objections remain.
- Sign-ups by tier.

## 9. Open items

- **Compliance:** sign-off on return figures, the "audited" claim and the NSE empanelment wording.
- **Investor deck:** the PDF at `/isomorph-one-investor-deck.pdf` is still to be supplied.
- **Model figures:** confirm the ₹5 Lakh "6 of 9 strategies" estimate and the investor model's Month 6 and Year 2 placeholders.
- **Brand screens:** replace the generic WhatsApp and broker screens with approved brand screenshots.
- **Research:** validate the proto-personas with five to eight user interviews.
