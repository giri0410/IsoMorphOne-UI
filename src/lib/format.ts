const LAKH = 1e5;
const CRORE = 1e7;

/** ₹1,23,456 — Indian digit grouping, no decimals. */
export function inr(value: number): string {
  const sign = value < 0 ? '−' : '';
  return `${sign}₹${Math.round(Math.abs(value)).toLocaleString('en-IN')}`;
}

/** Signed rupees, e.g. +₹854. */
export function signedInr(value: number): string {
  return value >= 0 ? `+${inr(value)}` : inr(value);
}

/** Compact lakh / crore, e.g. ₹23.97L, ₹1.22 Cr. */
export function compactInr(value: number): string {
  const sign = value < 0 ? '−' : '';
  const abs = Math.abs(value);
  const body = abs >= CRORE ? `${(abs / CRORE).toFixed(2)} Cr` : `${(abs / LAKH).toFixed(2)}L`;
  return `${sign}₹${body}`;
}

/** Basis points with a real minus sign, e.g. −2.1 bps. */
export function bps(value: number): string {
  return `${value.toFixed(1).replace('-', '−')} bps`;
}

export const units = { LAKH, CRORE };
