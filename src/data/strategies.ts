export interface StrategyGroup {
  id: string;
  group: string;
  name: string;
  summary: string; // short, for the Home table
  detail: string; // long, for How it trades
  track: string;
  trackNote?: string;
  trackTone?: 'profit' | 'neutral';
  /** Label colour of the group name on How it trades. */
  tone: 'navy' | 'profit' | 'gold';
  minCapital: string;
  minNote?: string;
  capacity: string;
  stat: string;
}

export const strategyGroups: StrategyGroup[] = [
  {
    id: 'apex', tone: 'navy', group: 'Stock picking', name: 'APEX Best Shadow',
    summary: 'Picks from 218 liquid stocks using opening volume and order flow, and skips likely traps. Each trade has a fixed 1.25% stop.',
    detail: 'Ranks 218 liquid stocks by how fast open interest and price are moving. It only trades when opening volume is at least 2.92× normal and two trap filters agree. Each trade has a fixed 1.25% stop.',
    track: 'Sharpe 3.19', trackNote: 'Session replay', minCapital: '₹1 Lakh', minNote: 'whole shares', capacity: '₹25 Lakh margin per client', stat: 'Sharpe 3.19 in session replay',
  },
  {
    id: 'core', tone: 'profit', group: 'Long-term core', name: 'COILBREAK™ + LiquidBees',
    summary: 'Holds Nifty 500 stocks for weeks with no borrowed money. Idle cash earns about 6.2% a year in LiquidBees.',
    detail: 'Buys Nifty 500 stocks when their price range tightens before a breakout, and holds for weeks with no leverage. Idle cash earns interest in LiquidBees.',
    track: '+76.8% in 3 yrs', trackNote: 'Max fall −10.1%', trackTone: 'profit', minCapital: '₹1 Lakh', capacity: '₹500 Cr, max fall −10.1%', stat: '+76.8% over 3 years',
  },
  {
    id: 'index', tone: 'navy', group: 'Index trio', name: 'Nifty, BankNifty, Sensex',
    summary: 'Trades index moves around weekly expiry and exits where large option positions cluster.',
    detail: 'Reads where large option sellers are positioned to judge whether the index is likely to be pushed up or held down, and exits near those levels.',
    track: 'NSE and BSE', minCapital: '₹5 Lakh', minNote: 'BankNifty at ₹10 Lakh', capacity: '₹420 Cr', stat: 'NSE and BSE',
  },
  {
    id: 'mcx', tone: 'gold', group: 'Evening commodities', name: 'Crude, natural gas, gold, silver',
    summary: 'Trades MCX until 23:30 while Indian stocks are closed. Gold tends to rise when stocks fall, which cushions bad days.',
    detail: 'Follows commodity momentum during the US session. Mini contracts are used first, moving to standard contracts as capital grows.',
    track: 'MCX evening', minCapital: '₹5 Lakh', capacity: '₹480 Cr', stat: 'Until 23:30',
  },
];

export const sessions = [
  {
    id: 'nse', time: '09:15', short: 'Stock market', name: 'NSE day', hours: '09:15 to 15:25',
    title: 'Day session: stocks and indices',
    body: 'Stock picking and the three index strategies trade while NSE and BSE are open. Every intraday position is closed by 15:20.',
    points: ['APEX Best Shadow trades liquid stocks with cash, not futures', 'Nifty, BankNifty and Sensex strategies work around their separate expiry days', 'Exits are spread across 14:56 to 15:02 so clients never all sell at once'],
    arc: 'M177.9 188.9 A90 90 0 0 1 51.1 177.9',
  },
  {
    id: 'mcx', time: '15:30', short: 'Commodities', name: 'MCX evening', hours: '15:30 to 23:30',
    title: 'Evening session: commodities',
    body: 'When Indian stocks close, the same capital trades crude oil, natural gas, gold and silver on MCX during US market hours.',
    points: ['These moves are largely unrelated to Indian stocks, which smooths returns', 'Gold tends to rise when stocks sell off, acting as an automatic hedge', 'Natural gas is sized down because it swings much more than the others'],
    arc: 'M47.2 172.9 A90 90 0 0 1 105.9 31.1',
  },
  {
    id: 'core', time: '23:30', short: 'Overnight core', name: 'Core', hours: '23:30 to 09:15',
    title: 'Overnight: the long-term core',
    body: 'Only long-term holdings stay open overnight, bought with your own money. Cash that is not in use earns interest in the meantime.',
    points: ['COILBREAK™ holds Nifty 500 stocks for weeks, with no leverage', 'About 82% of idle cash on average sits in LiquidBees, earning around 6.2% a year', 'From ₹20 Lakh, holdings can be pledged through CDSL to back day trades'],
    arc: 'M110.6 30.5 A90 90 0 0 1 181.4 185.8',
  },
] as const;

/** TODO(compliance): confirm 'audited' and the NSE empanelment wording before launch. */
export const keyFacts = [
  { value: '9', label: 'strategies across stocks, indices and commodities' },
  { value: '+76.8%', label: 'audited 3-year backtest of the long-term core', tone: 'profit' as const },
  { value: '₹0', label: 'of your money held by us' },
  { value: '−2.1 bps', label: 'average price lost per trade, with fair order routing' },
  { value: '0', label: 'servers or static IPs you need. NSE-empanelled (NSE/INSP/77559)' },
];

export const dayTimeline = [
  { time: '08:15', title: 'Morning check-in', body: 'Tap once to confirm your broker login for the day.' },
  { time: '09:15', title: 'Market opens', body: 'Stock and index strategies start trading.' },
  { time: '15:20', title: 'Day trades closed', body: 'Every intraday position is shut before the bell.' },
  { time: '15:30', title: 'Evening session', body: 'Commodity strategies trade crude, gas, gold and silver on MCX.' },
  { time: '23:45', title: 'Your daily report', body: 'A plain-English summary of every trade and skip.', highlight: true },
];

export const brokers = ['Dhan', 'Zerodha', 'Upstox', 'Fyers', 'Nuvama'];

/** The example explanation shown in the How it trades AI band. */
export const aiExample = {
  time: '10:32',
  title: 'Skipped RELIANCE',
  quote: 'Volume only 1.82× and a 61% fake-out score. It reversed 1.45% in 15 minutes.',
};
