import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBillingComparison, clampBillingInput } from './billingCalculator';

test('Free tier applies when subscribers count <= 25', () => {
  const result = calculateBillingComparison({
    monthlyRevenueEur: 5000,
    subscribersCount: 20,
  });

  assert.equal(result.myfundboxPlanName, 'Free');
  assert.equal(result.myfundboxMonthlyEur, 0);
  assert.equal(result.stripeBillingMonthlyEur, 35); // 5000 * 0.007
  assert.ok(result.annualSavingsVsStripe > 0);
});

test('Professional tier applies for 26 to 500 subscribers at €1,990 a year', () => {
  const result = calculateBillingComparison({
    monthlyRevenueEur: 80000,
    subscribersCount: 400,
  });

  assert.equal(result.myfundboxPlanName, 'Professional');
  assert.equal(result.myfundboxMonthlyEur, 166); // 1990 / 12, rounded
  assert.equal(result.stripeBillingMonthlyEur, 560); // 80000 * 0.007
  // Savings vs Stripe: 560 * 12 - 1990 = 4730 EUR / year
  assert.equal(result.annualSavingsVsStripe, 4730);
});

test('Advanced tier applies for > 500 subscribers at €3,990 a year', () => {
  const result = calculateBillingComparison({
    monthlyRevenueEur: 150000,
    subscribersCount: 1200,
  });

  assert.equal(result.myfundboxPlanName, 'Advanced');
  assert.equal(result.myfundboxMonthlyEur, 333); // 3990 / 12, rounded
  assert.equal(result.stripeBillingMonthlyEur, 1050); // 150000 * 0.007
  // Savings vs Stripe: 1050 * 12 - 3990 = 8610 EUR / year
  assert.equal(result.annualSavingsVsStripe, 8610);
  assert.ok(result.annualSavingsVsPaddle > 50000);
});

test('clamps extreme input values within safe bounds', () => {
  const clampedLow = clampBillingInput({ monthlyRevenueEur: -500, subscribersCount: 0 });
  assert.equal(clampedLow.monthlyRevenueEur, 1000);
  assert.equal(clampedLow.subscribersCount, 1);

  const clampedHigh = clampBillingInput({ monthlyRevenueEur: 5000000, subscribersCount: 999999 });
  assert.equal(clampedHigh.monthlyRevenueEur, 1000000);
  assert.equal(clampedHigh.subscribersCount, 50000);
});

