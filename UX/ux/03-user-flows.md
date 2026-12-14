# User flows

## Flow 1: first visit to sign-up (Arjun, ₹1 Lakh)

```mermaid
flowchart LR
  A["Lands on hero"] --> B{"Trusts the claim?"}
  B -- reads proof row --> C["+114.8% / ₹0 held / 2% limit"]
  C --> D["See a live pod"]
  D --> E["Changes capital, hovers chart, reads signals"]
  E --> F["Safety: four promises"]
  F --> G["Pricing: ₹1 Lakh = Seed, ₹799 a month"]
  G --> H["Start with ₹1 Lakh"]
  B -- not yet --> I["FAQ: can Isomorph take money out?"]
  I --> G
```

## Flow 2: onboarding (the three steps)

```mermaid
flowchart LR
  S1["Connect your broker<br/>Dhan, Zerodha, Upstox, Fyers or Nuvama<br/>approve on the broker's own page"] --> S2["Choose your capital<br/>strategies unlock with capital"]
  S2 --> S3["Check in once a day<br/>08:15 one tap"]
  S3 --> R["Pod trades on its own<br/>report at 23:45"]
```

## Flow 3: a normal trading day (Daily check-in)

| Time (IST) | Step | What the user sees |
|---|---|---|
| 08:15 | Morning reminder | A WhatsApp link asks them to start the day: capital, strategies on, daily loss limit |
| 08:16 | Confirm on your broker | They enter their own PIN or TOTP on the broker. Orders allowed, withdrawals not, access ends 00:05 |
| 08:55 | Pre-flight check | All 5 checks: broker login, cash and collateral, loss limit, market conditions, leftover positions |
| 09:15 | Day trading | Each trade appears in the broker app with a reason, e.g. "Bought 57 COFORGE" |
| 15:20 | Day trades closed | Every intraday position shut; exits spread 14:56 to 15:02 |
| 15:30 | Evening commodities | From ₹5 Lakh: crude, natural gas, gold and silver on MCX, all closed by 23:20 |
| 23:45 | Nightly report | "Today: +₹860 after all charges", slippage, traps skipped, tax ledger (ITR-3) updated |
| 00:05 | Login wiped | Broker access deleted; nothing can trade overnight without the user |

### Alternative scenarios (all in `checkIn.ts`)

- **Late check-in (09:38):** missed signals are skipped, never chased at old prices; later windows switch on straight away.
- **Margin is short:** pre-flight finds 20% less cash; all nine strategies scale to 0.80× before the open, with zero rejected orders, and the user sees it in plain words.
- **You sell yourself:** a manual sale is caught by the 5-second broker sync in 3.2 s; the pod cancels its stop order and never opens an accidental short.

## Flow 4: due diligence (Mr. Rao's advisor, Priya)

```mermaid
flowchart LR
  A["Header: Fair fills"] --> B["Pick a signal"]
  B --> C["Run the 100-client test"]
  C --> D["Compare: typical app vs Isomorph waves"]
  D --> E["Capacity per strategy, fleet status"]
  E --> F["Investors: simulator, unit economics"]
  F --> G["Open the investor deck"]
```
