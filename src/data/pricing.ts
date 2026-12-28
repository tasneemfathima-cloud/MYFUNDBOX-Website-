/**
 * MYFUNDBOX plan prices in EUR, the single source for the pricing page, the savings calculator
 * and page copy.
 *
 * Set by the MYFUNDBOX team on 2026-12-07: Professional costs €1,990 a year and Advanced €3,990 a
 * year, which is 20% off paying monthly. The monthly prices are derived from that:
 * yearly ÷ 12 ÷ 0.8, rounded to whole euros (€207 and €416), so the yearly saving is 20% when rounded.
 * Every price on the site is a whole-euro amount (team, 2026-12-07).
 * All prices include VAT (team, 2026-12-28). Show PRICE_TAX_NOTE next to them.
 */

export const ANNUAL_DISCOUNT = 0.2;

export const PRICE_TAX_NOTE = { en: 'incl. VAT', de: 'inkl. USt.' } as const;

const round = (n: number) => Math.round(n);

export interface PlanPrice {
  /** Price for a year, billed once a year. */
  yearly: number;
  /** Price per month when billed monthly (yearly is 20% off 12 × this). */
  monthly: number;
  /** What the yearly plan works out to per month. */
  yearlyPerMonth: number;
}

const plan = (yearly: number): PlanPrice => ({
  yearly,
  monthly: round(yearly / 12 / (1 - ANNUAL_DISCOUNT)),
  yearlyPerMonth: round(yearly / 12),
});

export const PLAN_PRICES = {
  free: { yearly: 0, monthly: 0, yearlyPerMonth: 0 } as PlanPrice,
  professional: plan(1990),
  advanced: plan(3990),
} as const;
