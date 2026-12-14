export interface FillRow { label: string; bps: number; tone: 'amber' | 'red' | 'teal' | 'gold'; }

export const FILL_SCALE = 70; // bps that fill a full bar

/** Example signals to run the test on. Same simulated fills; the label changes what the reader pictures. */
export const testSignals = [
  { id: 'coforge', label: 'COFORGE stock', detail: 'Stock picking, buy at ₹1,742.50' },
  { id: 'nifty', label: 'Nifty 25700 call', detail: 'Index trio, buy at ₹184.20' },
  { id: 'trent', label: 'TRENT delivery', detail: 'Long-term core, buy at ₹6,420.00' },
] as const;

export const fillComparison = [
  {
    id: 'typical', who: 'Typical retail algo app', title: 'Every client fires a market order at once', total: -38.4, tone: 'bad' as const,
    rows: [
      { label: 'Clients 1–20 buy at the best price', bps: -9, tone: 'amber' },
      { label: 'Clients 21–60 reach the third price level', bps: -36, tone: 'red' },
      { label: 'Clients 61–100 reach the fifth price level', bps: -68, tone: 'red' },
      { label: 'Everyone sells at exactly 15:00:00', bps: -24, tone: 'red' },
    ] as FillRow[],
    note: 'All 100 clients hit the same sell queue at 10:04:00.000. The last group pays 0.68% more, then everyone sells together at 15:00.',
  },
  {
    id: 'isomorph', who: 'Isomorph One', title: 'Fair queue, limit orders and overflow', total: -2.1, tone: 'good' as const,
    rows: [
      { label: 'Wave 1: ₹1L–₹5L clients, fair queue', bps: -1.4, tone: 'teal' },
      { label: 'Wave 2: 3 seconds later, second broker pool', bps: -2.0, tone: 'teal' },
      { label: 'Wave 3: large clients, limit capped at +0.12%', bps: -2.6, tone: 'gold' },
      { label: 'Exits spread randomly from 14:56 to 15:02', bps: -0.8, tone: 'teal' },
    ] as FillRow[],
    note: 'The router splits ₹1.8 Cr of combined demand across two broker pools, never pays more than 0.12% above market, and staggers exits.',
  },
];

export const orderPath = [
  { title: 'Signal and AI', body: 'Nine strategies and the AI catalyst engine send each trade idea to one central queue.' },
  { title: 'Depth check and waves', body: 'Demand from all clients is added up and checked against the order book, then split into fair waves.' },
  { title: "Your broker's approved route", body: "Orders go through your broker's empanelled API, tagged with the exchange algo ID." },
  { title: 'Login kept in memory only', body: 'Your daily login token lives in memory and is wiped at 00:05. A 5-second sync stops clashes if you trade by hand.' },
];

export const capacity = [
  { name: 'APEX stock options (older version)', value: '94%, waitlist only', pct: 94, tone: 'red' },
  { name: 'APEX Best Shadow (cash stocks)', value: '36%, ₹18 Cr of ₹50 Cr', pct: 36, tone: 'teal' },
  { name: 'Index trio', value: '13%, ₹53 Cr of ₹420 Cr', pct: 13, tone: 'blue' },
  { name: 'MCX evening commodities', value: '12%, ₹51 Cr of ₹480 Cr', pct: 12, tone: 'gold' },
  { name: 'COILBREAK™ long-term core', value: '4%, ₹20 Cr of ₹500 Cr', pct: 4, tone: 'green' },
] as const;

export const fleet = {
  parity: '98.7% in sync',
  armed: 88,
  late: 7,
  linkedAum: '₹34.8 Cr',
  brokers: [
    { name: 'Dhan', detail: '46 accounts, 31 ms' },
    { name: 'Zerodha', detail: '28 accounts, 42 ms' },
    { name: 'Upstox, Fyers, Nuvama', detail: '26 accounts, 40 ms' },
  ],
};
