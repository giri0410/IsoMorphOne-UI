# Research 1: audit of the existing site

**Reviewed:** https://isomorph-quantpod-demo.vercel.app/ (the QuantPod demo site), December 2026.
**Method:** heuristic review against the product's core promise, then a section-by-section content comparison with the new design.

## 1. What the business needs the page to say in five seconds

1. **What it is:** a quant fund, with real strategies and real automation.
2. **Where the money lives:** in the client's own broker account. Zero custody.
3. **How small you can start:** ₹1 Lakh, ₹799 a month.
4. **Why to trust it:** tested results, hard risk limits, plain-English explanations.

## 2. Hero review

| Heuristic | Existing site | Finding |
|---|---|---|
| Says what it is | Direct, product-first wording | Strong: people immediately read "algo fund". |
| Says where money lives | Present | Strong, and it is the biggest objection in India, so it must stay in the headline. |
| Shows proof | Numbers sit lower on the page | The proof (backtest, ₹0 custody, 2% stop) should sit directly under the call to action. |
| One clear first action | Several equal buttons | Needs one primary action (Start with ₹1 Lakh) and one secondary (See a live pod). |
| Price anxiety | Price is far from the CTA | Put "₹799 a month. Pause any time." directly under the buttons. |

**First new-design headline:** "Your own quant fund, trading inside your own broker account."
It was elegant but abstract: "your own quant fund" sounds like something you must build.

**Final headline:** "A 9-strategy quant fund that trades inside your own broker account."
- It says **what** (a quant fund), **how much** (nine strategies) and **where** (your own broker account) in one sentence.
- The subline adds the markets (NSE, BSE, MCX), the entry price (₹1 Lakh), the named brokers (Dhan, Zerodha, Upstox) and the explanation promise ("explained in plain English").
- The proof row (+114.8% backtest vs Nifty 500 +35.0%, ₹0 held, 2% daily loss limit) answers "does it work, is it safe, what's the worst day" before the user scrolls.

## 3. Content gap analysis

The new visual design was stronger, but the existing site's copy was more direct. Each gap below was closed by adopting or adapting the existing site's content:

| Area | Gap found | Change made |
|---|---|---|
| Live pod, signals | Existing site said "Plain-English AI Signals. Bundled from ₹799/mo." The new design had no price on the signals feature. | Headline "Plain-English AI signals. Included from ₹799 a month." |
| Live pod, profit card | Only a pre-tax number | Added the post-tax line (₹1.79L vs Nifty 500 ₹1.35L) |
| Live pod, loss card | No reassurance for small accounts | "Cash stocks only. No futures or options risk." under ₹5 Lakh |
| Live pod, report | Charges not mentioned | Nightly report mentions brokerage, STT and the tax ledger |
| Live pod, CTA | No link into the day | "Preview the day, 08:15 to 23:45" |
| How it trades | Static session clock | Live IST marker, "Now HH:MM IST. Live: …", a Live tag on the current session |
| Key facts | Softer claims | "audited 3-year backtest", "NSE-empanelled (NSE/INSP/77559)", "with fair order routing". Each is marked for compliance review in code. |
| Fair fills | Generic title | "Engineered so 500 clients never eat each other's fills.", kicker "For developers, quants and due diligence", a signal picker (COFORGE, Nifty 25700 call, TRENT) |
| Daily check-in | One happy path | Four scenarios (normal day, late check-in, margin short, you sell yourself), 08:55 pre-flight, 15:30 evening, enriched 23:45 report |
| Investors | No deck, no unit economics | Wedge headline, "Open the investor deck", unit economics (running cost, break-even of 5 Core clients, ₹0 custody risk) |
| Closing | Weak sign-off | "9 battle-tested strategies. Zero custody. Built for India's next 100,000 quant investors." |

## 4. Structural findings

- **Multi-page vs one page:** the target user is deciding whether to trust an algo with real money. A single scrolling story (what, proof, how, safety, cost) keeps them in one narrative. The final site is **one landing page** with anchor navigation and a header that highlights the current section as you scroll.
- **Wider layout:** dashboards and comparisons need room. The container went from 1200 to 1680 px.
- **Navigation:** five items centred (Live pod, How it trades, Fair fills, Pricing, Investors), with Daily check-in and the main CTA as buttons on the right.

## 5. Compliance flags raised during research

These items are in the code as `TODO(compliance)` and must be confirmed before launch:
- SEBI's retail-algo rules restrict advertising past or expected returns. `showReturns` in `src/data/hero.ts` switches the proof row to the strategy count.
- "Audited" backtest and the NSE empanelment number need written confirmation.
- Performance curves are backtested models and are labelled "not a promise of future returns".
