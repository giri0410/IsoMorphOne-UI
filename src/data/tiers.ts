/**
 * Capital tiers. Shared by the Home pricing finder and the Live pod demo.
 * TODO(product): confirm strategies per tier (engines: 6 at ₹5 Lakh is an estimate) and that the 2% daily loss limit applies to every tier.
 */
export interface Tier {
  id: string;
  short: string; // pill label, e.g. ₹1L
  label: string; // ₹1 Lakh
  name: string; // Seed, Starter...
  capital: number; // rupees
  plan: 'Seed plan' | 'Core plan' | 'Private plan' | 'Family office';
  price: string;
  /** Short price for the Live pod capital card. */
  priceShort: string;
  /** Strategies switched on, out of 9. */
  engines: number;
  strategies: string;
  markets: string;
  summary: string;
  cta: string;
  /** Multiplier on the ₹1 Lakh seed model used by the Live pod demo. */
  scale: number;
}

export const DAILY_LOSS_LIMIT = 0.02;

const HWM_PRICE = '1% a year + 15% above your high-water mark';

export const tiers: Tier[] = [
  { id: 'seed', priceShort: '₹799 a month', engines: 2, short: '₹1L', label: '₹1 Lakh', name: 'Seed', capital: 1e5, scale: 1, plan: 'Seed plan', price: '₹799 a month', strategies: '2 of 9', markets: 'NSE stocks', cta: 'Start with ₹1 Lakh',
    summary: 'Whole-share stock picking, the long-term core with LiquidBees, and plain-English signals. A low-cost way to see real trades in your own account before you add more.' },
  { id: 'starter', priceShort: '₹3,499 a month', engines: 6, short: '₹5L', label: '₹5 Lakh', name: 'Starter', capital: 5e5, scale: 5, plan: 'Core plan', price: '₹3,499 a month', strategies: 'Index + commodities added', markets: 'NSE, BSE, MCX', cta: 'Start with ₹5 Lakh',
    summary: 'Adds Nifty and Sensex index trading and the evening commodity session, plus a daily audit report and a tax pack for your CA.' },
  { id: 'full', priceShort: '₹3,499 a month', engines: 9, short: '₹10L', label: '₹10 Lakh', name: 'Full 9', capital: 1e6, scale: 10, plan: 'Core plan', price: '₹3,499 a month', strategies: 'All 9', markets: 'NSE, BSE, MCX', cta: 'Start with ₹10 Lakh',
    summary: 'Every strategy is on, including BankNifty. Your capital is spread across stocks, indices and commodities through the day and evening.' },
  { id: 'stacked', priceShort: '₹3,499 a month', engines: 9, short: '₹20L', label: '₹20 Lakh', name: 'Stacked', capital: 2e6, scale: 20, plan: 'Core plan', price: '₹3,499 a month', strategies: 'All 9, with pledging', markets: 'NSE, BSE, MCX', cta: 'Start with ₹20 Lakh',
    summary: 'All nine strategies, plus guided pledging of your holdings through CDSL, so the same capital can back more trades.' },
  { id: 'hni50', priceShort: '1% + 15% above peak', engines: 9, short: '₹50L', label: '₹50 Lakh', name: 'HNI', capital: 5e6, scale: 50, plan: 'Private plan', price: HWM_PRICE, strategies: 'All 9, priority capacity', markets: 'NSE, BSE, MCX', cta: 'Talk to us',
    summary: 'You only pay the performance fee on new profits above your previous peak, after an 8% hurdle. No fee in a drawdown.' },
  { id: 'hni100', priceShort: '1% + 15% above peak', engines: 9, short: '₹1Cr', label: '₹1 Crore', name: 'HNI', capital: 1e7, scale: 100, plan: 'Private plan', price: HWM_PRICE, strategies: 'All 9, priority capacity', markets: 'NSE, BSE, MCX', cta: 'Talk to us',
    summary: 'Larger orders are worked more slowly to protect your price, and you get a dedicated advisor portal.' },
  { id: 'family', priceShort: '1% + 15% above peak', engines: 9, short: '₹5Cr', label: '₹5 Crore', name: 'Family', capital: 5e7, scale: 500, plan: 'Family office', price: HWM_PRICE, strategies: 'All 9, across family accounts', markets: 'NSE, BSE, MCX', cta: 'Talk to us',
    summary: 'Run up to six family accounts (different PANs) from one console, with combined reporting.' },
];
