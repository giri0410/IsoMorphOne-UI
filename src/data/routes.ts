/** Section anchors on the landing page. Keep ids in sync with the <section id> in each section component. */
export const anchors = {
  top: '#top',
  livePod: '#live-pod',
  howItTrades: '#how-it-trades',
  fairFills: '#fair-fills',
  dailyCheckIn: '#daily-check-in',
  pricing: '#pricing',
  investors: '#investors',
  faq: '#faq',
} as const;

export const mainNav = [
  { label: 'Live pod', href: anchors.livePod },
  { label: 'How it trades', href: anchors.howItTrades },
  { label: 'Fair fills', href: anchors.fairFills },
  { label: 'Pricing', href: anchors.pricing },
  { label: 'Investors', href: anchors.investors },
];

export const footerNav = [
  { label: 'Live pod', href: anchors.livePod },
  { label: 'How it trades', href: anchors.howItTrades },
  { label: 'Fair fills and technology', href: anchors.fairFills },
  { label: 'Daily check-in', href: anchors.dailyCheckIn },
  { label: 'Pricing', href: anchors.pricing },
  { label: 'For investors', href: anchors.investors },
  { label: 'Questions', href: anchors.faq },
];
