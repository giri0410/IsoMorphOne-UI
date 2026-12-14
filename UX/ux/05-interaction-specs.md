# Interaction specs

## 1. Hero dot field (`ParticleField`)

![Pointer ring](../mockups/screenshots/desktop/01b-hero-pointer-ring.png)

Inspired by the pointer-reactive hero on antigravity.google, redrawn in the brand's own language: the dots echo the logo's dotted joints, and the ring turns gold like the growth line.

| Property | Value |
|---|---|
| Rendering | Plain canvas 2D + `requestAnimationFrame`. No animation library. |
| Field | Jittered grid of dots, `spacing` 46px, radius 1.1–1.7px, 6% gold |
| Resting opacity | Navy 22% (`REST_NAVY`), gold 32% (`REST_GOLD`) |
| Pointer | Dots within `reach` 400px are pulled toward a ring at `ringRadius` 190px |
| On the ring | Dot turns gold, grows by `RING_GROW` 1.2px, gains up to 45% opacity (`RING_BOOST`) |
| Easing | Pointer follows at 0.12 per frame (like `gsap.quickTo`); ring fades in and out at 0.06; dots ease at 0.1 |
| Idle | Each dot drifts ±1.2px on a slow sine, so the field never looks frozen |
| Leave | When the pointer leaves the hero, dots ease back home |
| Performance | Resting dots are batched into one path per colour. The loop stops when the hero is off-screen (IntersectionObserver) or the tab is hidden. DPR capped at 2. About 56 fps measured at 1440×900. |
| Reduced motion | One still frame, no pointer listeners |
| Touch | No hover, so phones show the calm field; the ring appears only while a finger drags |
| Layering | Canvas is `pointer-events: none` under the content; a 120px fade blends into the next section |

## 2. Inspectable chart (Live pod)

- **Hover, touch or arrow keys** move a vertical rule to the nearest month. The tooltip shows the month and both values (pod vs Nifty 500), and flips sides near the edges.
- **1 year / 3 years** toggle swaps the data; the end dots and y labels update.
- **Example:** hovering Jan 2025 reads ₹1.31L vs ₹1.03L.

## 3. Capital picker (Live pod) and plan finder (Pricing)

- Seven capital pills (₹1L … ₹5Cr). Choosing one rescales positions, P&L, the loss limit (always 2%) and the plan note (plan, price, strategies on).
- Below ₹5 Lakh the loss card adds "Cash stocks only. No futures or options risk."

## 4. How it trades: session dial

- Three arcs (NSE day, MCX evening, long-term core) centred on a 240px dial.
- A marker on the dial shows the **current IST time**; the line under it reads "Now HH:MM IST. Live: …".
- The live session's tab carries a **Live** tag and is selected by default.

## 5. Fair fills: 100-client test

1. Pick a signal: COFORGE stock, Nifty 25700 call or TRENT delivery.
2. **Run the 100-client test.** The bars fill: a typical app (everyone fires a market order) next to Isomorph (fair queue, limit orders, overflow waves).
3. The button becomes "Test complete" (disabled), and **Reset** appears.
4. Fleet status has **Test emergency stop** / **Resume all**.

## 6. Daily check-in: phone

- The scenario control (Normal day, Late check-in, Margin is short, You sell yourself) resets to step 1.
- The step list and the phone stay in sync. Back, "n of N" and Next step through the day, and the phone's own action button does too.
- The phone screen switches skin by step: WhatsApp, broker or app.

## 7. Investor simulator

- Stage pills: 6-month pilot, Year 1 target, Year 2 scale. Each preset fills the sliders; once you move a slider no pill is selected.
- At the Year 2 defaults the simulator shows ₹66.15 Cr, ₹1.22 Cr, ₹1.44 Cr, 96% and ₹2.56 Cr.

## 8. Header

- **Sticky.** Scroll-spy underlines the current section in gold.
- **Below 1240px:** a Menu button opens the nav. It closes on link click, on resize, and on hash change.
