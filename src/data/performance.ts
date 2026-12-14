/**
 * Seed model (₹1 Lakh) equity curves, normalised to an SVG box of 560 x 170.
 * TODO(data): replace with the real monthly series from the backtest export.
 * The 1-year series is illustrative (taken from the first 12 months of the 3-year curve).
 */
export interface PerformanceRange {
  id: '1y' | '3y';
  label: string;
  from: string;
  to: string;
  podPct: string;
  indexPct: string;
  gainOnSeed: number; // rupees on ₹1 Lakh
  alphaOnSeed: number;
  pod: string; // SVG path
  index: string;
  /** Chart y of ₹1 Lakh (the start value) and rupees per SVG unit, for reading values off the curve. */
  baseY: number;
  rupeesPerUnit: number;
  /** First month of the series, as [year, monthIndex 0–11]. One point per month. */
  start: [number, number];
  /** Value of ₹1 Lakh at the end after tax, if known. */
  postTaxEnd?: number;
  postTaxIndexEnd?: number;
}

export const CHART_W = 560;
export const CHART_H = 170;

export const performance: Record<'1y' | '3y', PerformanceRange> = {
  '3y': {
    id: '3y', label: '3-year', from: 'Dec 2023', to: 'Dec 2026', podPct: '+114.8%', indexPct: '+35.0%', gainOnSeed: 114800, alphaOnSeed: 79800, baseY: 157.4, rupeesPerUnit: 114800 / (157.4 - 12.8), start: [2023, 11], postTaxEnd: 179000, postTaxIndexEnd: 135000,
    pod: 'M0 157.4 L15.6 155.5 L31.1 151.1 L46.7 149.1 L62.2 147.3 L77.8 147.5 L93.3 145.4 L108.9 138.5 L124.4 133.8 L140 126.6 L155.6 122.3 L171.1 117.2 L186.7 112.8 L202.2 116.3 L217.8 114.7 L233.3 114.6 L248.9 114.6 L264.4 113.9 L280 113.5 L295.6 109.3 L311.1 103.2 L326.7 98 L342.2 94.2 L357.8 87.7 L373.3 86.7 L388.9 80.9 L404.4 74.5 L420 73.5 L435.6 59.7 L451.1 51.7 L466.7 39.5 L482.2 38.2 L497.8 37.5 L513.3 34.4 L528.9 29.7 L544.4 20.2 L560 12.8',
    index: 'M0 157.4 L15.6 158.9 L31.1 164.8 L46.7 166.9 L62.2 153.8 L77.8 158.5 L93.3 153.9 L108.9 147.5 L124.4 158.4 L140 155.5 L155.6 141.1 L171.1 156.8 L186.7 157.2 L202.2 155.7 L217.8 160.4 L233.3 153.6 L248.9 151.6 L264.4 162.1 L280 152.4 L295.6 143.8 L311.1 132.2 L326.7 115.3 L342.2 108.8 L357.8 104.7 L373.3 115.2 L388.9 106 L404.4 109.5 L420 111.3 L435.6 121.2 L451.1 128 L466.7 130.4 L482.2 115 L497.8 132.2 L513.3 143.3 L528.9 138.5 L544.4 121.9 L560 113.3',
  },
  '1y': {
    id: '1y', label: '1-year', from: 'Dec 2025', to: 'Dec 2026', podPct: '+35.4%', indexPct: '+0.2%', gainOnSeed: 35400, alphaOnSeed: 35200, baseY: 151.1, rupeesPerUnit: 35400 / (151.1 - 17.3), start: [2025, 11],
    pod: 'M0 151.1 L46.7 145.4 L93.3 132.2 L140 126.2 L186.7 120.8 L233.3 121.4 L280 115.1 L326.7 94.4 L373.3 80.3 L420 58.7 L466.7 45.8 L513.3 30.5 L560 17.3',
    index: 'M0 151.1 L46.7 155.6 L93.3 166 L140 168.5 L186.7 140.3 L233.3 154.4 L280 140.6 L326.7 121.4 L373.3 154.1 L420 145.4 L466.7 102.2 L513.3 149.3 L560 150.5',
  },
};

/** Parses "M0 157.4 L15.6 155.5 ..." into points. */
export function pathPoints(path: string): { x: number; y: number }[] {
  return [...path.matchAll(/([\d.]+) ([\d.]+)/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]) }));
}

/** Rupee value of a ₹1 Lakh pod at chart height y. */
export function valueAt(range: PerformanceRange, y: number): number {
  return 100000 + (range.baseY - y) * range.rupeesPerUnit;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function monthLabel(range: PerformanceRange, i: number): string {
  const total = range.start[1] + i;
  return `${MONTHS[total % 12]} ${range.start[0] + Math.floor(total / 12)}`;
}
