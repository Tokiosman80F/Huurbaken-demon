// Same steps as the worked example on the homepage: rent × regional multiplier = reference value,
// minus work due, minus our 8% margin. Rounded, and shown as a range: it is an estimate.
export const regions = { nrw: 16, lower_saxony: 15, rhineland_palatinate: 14.5 } as const;
export const conditions = { good: 0, average: 0.08, poor: 0.16 } as const;

export type Region = keyof typeof regions;
export type Condition = keyof typeof conditions;

const round = (n: number) => Math.round(n / 5_000) * 5_000;

export function estimate(annualRent: number, region: Region, condition: Condition) {
  if (!(annualRent > 0)) return null;
  const reference = annualRent * regions[region];
  const offer = reference * (1 - conditions[condition]) * 0.92;
  return { low: round(offer * 0.94), high: round(offer * 1.04) };
}
