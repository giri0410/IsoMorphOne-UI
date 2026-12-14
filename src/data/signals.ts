export type SignalKind = 'trade' | 'skip' | 'market';

export interface Signal {
  time: string;
  kind: SignalKind;
  title: string;
  tag: (scale: number) => string;
  text: string;
}

export const signalFilters: { id: 'all' | SignalKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'trade', label: 'Trades' },
  { id: 'skip', label: 'Skipped' },
  { id: 'market', label: 'Market shifts' },
];

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export const signals: Signal[] = [
  { time: '10:04', kind: 'trade', title: 'Bought', tag: () => 'COFORGE',
    text: 'Opening volume hit 3.84× normal, in line with a ₹420 Cr European deal filing. Four years of trap history say this pattern is clean (18% risk).' },
  { time: '10:32', kind: 'skip', title: 'Skipped', tag: (s) => `Saved ${rupees(620 * s)}`,
    text: 'RELIANCE looked like a breakout, but volume was only 1.82× and the fake-out score was 61%. It reversed 1.45% within 15 minutes.' },
  { time: '11:15', kind: 'market', title: 'Market shift', tag: () => 'Nifty 25,700',
    text: 'Put sellers added 18.4 lakh contracts at 25,650, which tends to push the index up. Exit set at 25,800.' },
  { time: '15:20', kind: 'trade', title: 'Closed', tag: () => 'All intraday',
    text: 'Every intraday trade was closed at a random moment between 14:56 and 15:02, so clients do not all sell at once.' },
];

/** Example positions for a ₹1 Lakh pod; quantities and P&L scale with capital. */
export const seedPositions = [
  { symbol: 'COFORGE, intraday', source: 'Stock picking (APEX Best Shadow)', qty: 57, unit: 'shares', pnl: 854 },
  { symbol: 'TRENT, delivery', source: 'Long-term core (COILBREAK™)', qty: 3, unit: 'shares', pnl: 212 },
  { symbol: 'LIQUIDBEES', source: 'Idle cash earning ~6.2% a year', qty: 34, unit: 'units', pnl: 6 },
];

export const SEED_DAY_NET = 860;

/** The short ledger shown in the Home hero. */
export const heroLedger = [
  { time: '09:16', title: 'Bought 57 COFORGE shares', body: 'Trading volume opened at 3.8× normal, backed by a ₹420 Cr deal announcement.', value: '+₹854', tone: 'profit' as const },
  { time: '10:32', title: 'Skipped RELIANCE', body: 'Buying was too weak to trust. It fell 1.45% in the next 15 minutes.', value: '₹620 saved', tone: 'gold' as const },
  { time: '15:20', title: 'Closed every intraday trade', body: 'Nothing bought on margin is carried overnight.', value: '+₹1,072', tone: 'profit' as const },
];
