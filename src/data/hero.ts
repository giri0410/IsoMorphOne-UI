/**
 * Hero proof row. Shown right under the call to action.
 * TODO(compliance): SEBI's retail algo rules restrict advertising past or expected returns.
 * If the backtest figure is not cleared, set `showReturns` to false; the row then shows the strategy count instead.
 */
export const showReturns = true;

export const heroProof = [
  showReturns
    ? { value: '+114.8%', label: '3-year backtest on ₹1 Lakh', note: 'Nifty 500: +35.0%', tone: 'profit' as const }
    : { value: '9', label: 'strategies across 3 markets', note: 'NSE, BSE and MCX', tone: undefined },
  { value: '₹0', label: 'of your money held by us', note: 'Funds stay with your broker', tone: undefined },
  { value: '2%', label: 'daily loss limit', note: 'Trading stops for the day', tone: undefined },
];
