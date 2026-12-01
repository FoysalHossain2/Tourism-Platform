export interface PolicyRule { hoursBeforeStart: number; refundPercent: number }

/** Returns the refund percentage for a cancellation made `hoursUntilStart` hours before departure.
 *  The rule with the largest hoursBeforeStart that is still satisfied wins; otherwise 0%. */
export function computeRefundPercent(policy: PolicyRule[], hoursUntilStart: number): number {
  const sorted = [...policy].sort((a, b) => b.hoursBeforeStart - a.hoursBeforeStart);
  for (const rule of sorted) {
    if (hoursUntilStart >= rule.hoursBeforeStart) return rule.refundPercent;
  }
  return 0;
}

export const refundAmount = (paid: number, percent: number) => Math.floor((paid * percent) / 100);
