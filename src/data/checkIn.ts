export type Tone = 'default' | 'profit' | 'loss' | 'gold';
export type Screen = 'whatsapp' | 'broker' | 'app';

export interface CheckInStep {
  time: string;
  title: string;
  description: string;
  screen: Screen;
  heading: string;
  lines: { label: string; value: string; tone?: Tone }[];
  note: string;
  noteTone?: Tone;
  action: string;
}

export interface Scenario {
  id: string;
  label: string;
  intro: string;
  steps: CheckInStep[];
}

const wipe: CheckInStep = {
  time: '00:05', title: 'Login wiped', description: "Today's broker access is deleted from memory. Nothing can trade overnight without you.", screen: 'app',
  heading: 'Access ended for today', lines: [{ label: 'Broker login', value: 'Deleted' }, { label: 'Long-term holdings', value: 'Stay in your account' }, { label: 'Next check-in', value: '08:15' }],
  note: 'No one can trade in your account until you allow it again.', action: 'Start again',
};

export const scenarios: Scenario[] = [
  {
    id: 'standard', label: 'Normal day', intro: 'About 10 seconds of your time. Everything else runs on its own.',
    steps: [
      { time: '08:15', title: 'Morning reminder', description: 'A WhatsApp link asks you to start the day. No copying codes, no server.', screen: 'whatsapp',
        heading: 'Good morning. Ready to trade today?', lines: [{ label: 'Capital', value: '₹1,00,000' }, { label: 'Strategies on', value: '2 of 9' }, { label: 'Daily loss limit', value: '₹2,000' }],
        note: 'Skip it and your pod simply stays off today.', action: 'Start today' },
      { time: '08:16', title: 'Confirm on your broker', description: "You enter your own PIN or TOTP on Dhan, Zerodha or Upstox. We never see it.", screen: 'broker',
        heading: 'Allow Isomorph One to place orders today?', lines: [{ label: 'Can place orders', value: 'Yes', tone: 'profit' }, { label: 'Can withdraw money', value: 'No', tone: 'loss' }, { label: 'Access ends', value: 'Tonight, 00:05' }],
        note: 'This screen belongs to your broker, not to Isomorph.', action: 'Allow for today' },
      { time: '08:55', title: 'Pre-flight check', description: 'Five checks run before the market opens, so nothing fails mid-trade.', screen: 'app',
        heading: 'All 5 checks passed', lines: [{ label: 'Broker login', value: 'Valid', tone: 'profit' }, { label: 'Cash and collateral', value: 'Enough (50:50 rule)', tone: 'profit' }, { label: 'Daily loss limit', value: '₹2,000 set' }, { label: 'Market conditions', value: 'Normal' }, { label: 'Leftover positions', value: 'None' }],
        note: 'Ready for 09:15. You can pause any time.', action: 'Got it' },
      { time: '09:15', title: 'Day trading', description: 'Stock and index strategies trade. Each trade shows up in your broker app with a reason.', screen: 'app',
        heading: 'Bought 57 COFORGE', lines: [{ label: 'Why', value: '3.8× volume, deal filing' }, { label: 'Stop', value: '−1.25%' }, { label: 'Now', value: '+₹854', tone: 'profit' }],
        note: '10:32 Skipped RELIANCE, saved ₹620.', noteTone: 'gold', action: 'See all trades' },
      { time: '15:20', title: 'Day trades closed', description: 'Every intraday position is shut. Nothing on margin is held overnight.', screen: 'app',
        heading: 'All intraday trades closed', lines: [{ label: 'Exits spread over', value: '14:56 to 15:02' }, { label: 'Open intraday', value: '0' }, { label: 'Day so far', value: '+₹1,072', tone: 'profit' }],
        note: 'Long-term holdings stay as they are.', action: 'Next' },
      { time: '15:30', title: 'Evening commodities', description: 'From ₹5 Lakh, the same morning login trades crude, natural gas, gold and silver on MCX.', screen: 'app',
        heading: 'Evening session on', lines: [{ label: 'Session', value: '15:30 to 23:25' }, { label: 'All closed by', value: '23:20' }, { label: 'Held overnight', value: 'Long-term core only' }],
        note: 'On the ₹1 Lakh plan this step is skipped.', action: 'Next' },
      { time: '23:45', title: 'Nightly report', description: 'A plain-English summary arrives on WhatsApp, matched against your broker statement.', screen: 'whatsapp',
        heading: 'Today: +₹860 after all charges', lines: [{ label: 'Net P&L after STT and charges', value: '+₹860', tone: 'profit' }, { label: 'Price lost to slippage', value: '−2.1 bps' }, { label: 'Traps skipped', value: '1, saved ₹620', tone: 'gold' }, { label: 'Tax ledger (ITR-3)', value: 'Updated' }],
        note: 'Full report and tax records are in the app.', action: 'Open report' },
      wipe,
    ],
  },
  {
    id: 'late', label: 'Late check-in', intro: 'You checked in at 09:38 instead of 08:15.',
    steps: [
      { time: '09:38', title: 'You check in late', description: 'You tap the WhatsApp link after the market has opened.', screen: 'whatsapp',
        heading: 'Checked in at 09:38', lines: [{ label: 'Market opened', value: '09:15' }, { label: 'Missed', value: '23 minutes' }, { label: 'Pod', value: 'Starting now', tone: 'profit' }],
        note: 'Late is fine. Nothing is lost by waiting.', action: 'Next' },
      { time: '09:38', title: 'Missed trades are skipped', description: 'The 09:20 index signal is marked as skipped. The pod never chases old morning prices.', screen: 'app',
        heading: '09:20 index signal skipped', lines: [{ label: 'Reason', value: 'Checked in late' }, { label: 'Chase the old price', value: 'Never' }, { label: 'Money at risk', value: '₹0' }],
        note: 'Buying late at a worse price is how most losses start.', noteTone: 'gold', action: 'Next' },
      { time: '09:40', title: 'The rest of the day runs', description: 'Every later window switches on straight away.', screen: 'app',
        heading: 'Remaining sessions on', lines: [{ label: 'Stock picking', value: '09:40 to 13:00' }, { label: 'Long-term core check', value: '15:15' }, { label: 'Evening commodities', value: '15:30 to 23:25' }],
        note: 'Your nightly report shows what was skipped and why.', action: 'Next' },
      wipe,
    ],
  },
  {
    id: 'margin', label: 'Margin is short', intro: 'You withdrew ₹10 Lakh yesterday from a ₹50 Lakh account.',
    steps: [
      { time: '08:55', title: 'Shortfall found', description: 'The pre-flight check sees less cash than your plan expects.', screen: 'app',
        heading: 'Margin is 20% short', lines: [{ label: 'Plan expects', value: '₹50,00,000' }, { label: 'Available today', value: '₹40,00,000' }, { label: 'Short by', value: '−20%', tone: 'loss' }],
        note: 'Nothing has traded yet.', action: 'Next' },
      { time: '08:55', title: 'Every strategy scales down', description: 'All nine strategies shrink their order sizes to 0.80× before the open.', screen: 'app',
        heading: 'Auto-scaled to 0.80×', lines: [{ label: 'Strategies resized', value: '9 of 9' }, { label: 'Orders rejected mid-trade', value: '0', tone: 'profit' }, { label: 'Daily loss limit', value: '₹80,000 (2%)' }],
        note: 'Without this, orders would bounce halfway through a trade.', action: 'Next' },
      { time: '09:00', title: 'You see it before the open', description: 'The change is shown on your pre-flight screen, in plain words.', screen: 'app',
        heading: 'Trading at 0.80× today', lines: [{ label: 'Live margin', value: '₹40 Lakh' }, { label: 'Back to full size', value: 'When cash returns' }, { label: 'Action needed', value: 'None' }],
        note: 'Add funds any time and tomorrow runs at full size.', action: 'Next' },
      wipe,
    ],
  },
  {
    id: 'manual', label: 'You sell yourself', intro: 'You sold a position yourself in your broker app.',
    steps: [
      { time: '10:42', title: 'You sell in your broker app', description: 'You close the COFORGE position by hand.', screen: 'broker',
        heading: 'Sold 57 COFORGE', lines: [{ label: 'Placed by', value: 'You' }, { label: 'Time', value: '10:42:06' }, { label: 'Position now', value: '0 shares' }],
        note: 'Your account, your call. The pod respects it.', action: 'Next' },
      { time: '10:42', title: 'Caught in 3.2 seconds', description: 'The 5-second sync with your broker sees the position is gone.', screen: 'app',
        heading: 'Manual exit detected', lines: [{ label: 'Detected in', value: '3.2 s' }, { label: "Pod's stop order", value: 'Cancelled' }, { label: 'Accidental short', value: 'Never opened', tone: 'profit' }],
        note: 'Logged as a manual override in your nightly report.', action: 'Next' },
      wipe,
    ],
  },
];
