# Information architecture

The site is **one landing page**. Each "page" from the early prototype became a section with its own anchor, so a visitor never leaves the story.

## Page outline (in scroll order)

| # | Section | Anchor | Job of the section | Main question it answers |
|---|---|---|---|---|
| 1 | Hero | `#top` | Say what it is, show proof, one CTA | "What is this, and does it work?" |
| 2 | Three steps | `#how` | Remove setup fear | "Is it hard to start?" |
| 3 | Live pod | `#live-pod` | Let people play with a real-looking account | "What would it look like with my money?" |
| 4 | How it trades | `#how-it-trades` | Explain sessions and strategies | "What does it actually do all day?" |
| 5 | Safety | `#safety` | Four promises | "Can I lose everything?" |
| 6 | Fair fills | `#fair-fills` | Engineering proof for experts | "Will other clients eat my price?" |
| 7 | Daily check-in | `#daily-check-in` | The daily ritual on a phone | "What do I have to do every day?" |
| 8 | Pricing | `#pricing` | Plan finder by capital | "What does it cost me?" |
| 9 | Investors | `#investors` | Business case | "Is this a good company?" |
| 10 | FAQ | `#faq` | Remaining objections | "What about tax, crashes, pausing?" |
| 11 | Closing CTA | | Final push | |

## Site map

```mermaid
flowchart TD
  H["Header: logo, nav, Daily check-in, Start with ₹1 Lakh"]
  H --> T["#top Hero"]
  T --> S["#how Three steps"]
  S --> LP["#live-pod Live pod"]
  LP --> HT["#how-it-trades How it trades"]
  HT --> SF["#safety Safety"]
  SF --> FF["#fair-fills Fair fills"]
  FF --> DC["#daily-check-in Daily check-in"]
  DC --> PR["#pricing Pricing"]
  PR --> IN["#investors Investors"]
  IN --> FAQ["#faq Questions"]
  FAQ --> CTA["Closing CTA"]
  CTA --> F["Footer"]
```

## Navigation model

- **Header:** logo (to `#top`); five centred links (Live pod, How it trades, Fair fills, Pricing, Investors); buttons Daily check-in and **Start with ₹1 Lakh** (primary).
- **Scroll-spy:** an IntersectionObserver (`useActiveSection`) highlights the current section in the nav with a gold underline.
- **Below 1240 px:** the nav collapses behind a **Menu** button.
- **Footer:** seven links (Live pod, How it trades, Fair fills and technology, Daily check-in, Pricing, For investors, Questions) and the risk statement.
- **Anchor offset:** every section has `scroll-margin-top: 90px`, so headings land below the sticky header.

## Content model

All copy and numbers live in `src/data/*.ts`, separate from layout:

| File | Content |
|---|---|
| `hero.ts` | Proof row, `showReturns` compliance switch |
| `tiers.ts` | 7 capital tiers, prices, strategies, CTAs |
| `performance.ts` | 3-year and 1-year model curves |
| `signals.ts` | Signals, positions, hero ledger |
| `strategies.ts` | Sessions, strategy groups, key facts, AI example |
| `fairFills.ts` | Fill comparison, order path, capacity, fleet |
| `checkIn.ts` | Four daily scenarios |
| `investors.ts` | Stages, assumptions, revenue model |
| `faq.ts` | Questions and answers |
| `routes.ts` | Anchors and nav labels |
