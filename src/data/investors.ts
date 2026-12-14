import { units } from '@/lib/format';

export interface ClientMix { seed: number; core: number; priv: number; }

/** TODO(business): the 6-month and Year 2 presets are placeholders; Year 1 matches the current deck. */
export const stages: { id: string; label: string; mix: ClientMix }[] = [
  { id: 'm6', label: '6-month pilot', mix: { seed: 60, core: 25, priv: 8 } },
  { id: 'y1', label: 'Year 1 target', mix: { seed: 250, core: 120, priv: 40 } },
  { id: 'y2', label: 'Year 2 scale', mix: { seed: 800, core: 350, priv: 120 } },
];

export const assumptions = {
  seedPrice: 799,
  corePrice: 3499,
  seedCapital: 1 * units.LAKH,
  avgCoreCapital: 13.04 * units.LAKH,
  avgPrivateCapital: 1.2 * units.CRORE,
  managementFee: 0.01,
  privateReturn: 0.2,
  performanceFee: 0.15,
  baseBurn: 180_000, // ~₹15k a month
  burnPerClient: 2_161,
};

export function runModel(mix: ClientMix, a = assumptions) {
  const seed = mix.seed * a.seedPrice * 12;
  const core = mix.core * a.corePrice * 12;
  const privateAum = mix.priv * a.avgPrivateCapital;
  const mgmt = privateAum * a.managementFee;
  const perf = privateAum * a.privateReturn * a.performanceFee;
  const burn = a.baseBurn + a.burnPerClient * (mix.seed + mix.core + mix.priv);
  const revenue = seed + core + mgmt + perf;
  return {
    linkedAum: mix.seed * a.seedCapital + mix.core * a.avgCoreCapital + privateAum,
    fixedArr: seed + core + mgmt,
    performanceFees: perf,
    seed, core, privateTotal: mgmt + perf, burn,
    surplus: revenue - burn,
    grossMargin: revenue > 0 ? (revenue - burn) / revenue : 0,
  };
}

export const growthPath = [
  { step: 'Step 1: entry', price: '₹799 / month', title: '₹1 Lakh seed plan', body: 'Whole-share stock picking, COILBREAK™, LiquidBees and plain-English signals. Sceptical investors see real trades in their own account before scaling up.' },
  { step: 'Step 2: core', price: '₹3,499 / month', title: '₹5 Lakh to ₹25 Lakh', body: "All 8–9 strategies across NSE, BSE and MCX evening, guided CDSL pledging, a daily audit report and a one-click tax pack (ITR-3) for the client's CA." },
  { step: 'Step 3: scale', price: '1% + 15% above HWM', title: '₹50 Lakh to ₹5 Crore+', body: 'Performance fee only above the high-water mark and an 8% hurdle, nothing in a drawdown. Family console for up to six PANs, overflow capacity and an advisor portal.', featured: true },
];

/** Paid Core clients needed to cover the base running cost. */
export function breakEvenCoreClients(a = assumptions): number {
  return Math.ceil(a.baseBurn / (a.corePrice * 12 - a.burnPerClient));
}

/** TODO(business): put the deck PDF at public/isomorph-one-investor-deck.pdf, or point this at the hosted deck. */
export const investorDeckUrl = `${import.meta.env.BASE_URL}isomorph-one-investor-deck.pdf`;
