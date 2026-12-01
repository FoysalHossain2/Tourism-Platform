import { describe, expect, it } from "vitest";
import { computeRefundPercent, refundAmount } from "../services/refund-policy";

const policy = [
  { hoursBeforeStart: 72, refundPercent: 50 },
  { hoursBeforeStart: 168, refundPercent: 100 },
];

describe("computeRefundPercent", () => {
  it("gives a full refund when cancelled early", () => expect(computeRefundPercent(policy, 200)).toBe(100));
  it("gives a partial refund inside the first window", () => expect(computeRefundPercent(policy, 100)).toBe(50));
  it("gives nothing inside the last window", () => expect(computeRefundPercent(policy, 10)).toBe(0));
  it("handles exact boundaries", () => {
    expect(computeRefundPercent(policy, 168)).toBe(100);
    expect(computeRefundPercent(policy, 72)).toBe(50);
  });
  it("returns 0 for an empty policy", () => expect(computeRefundPercent([], 500)).toBe(0));
});

describe("refundAmount", () => {
  it("rounds down so we never refund more than paid", () => expect(refundAmount(1001, 50)).toBe(500));
  it("full and zero", () => {
    expect(refundAmount(5000, 100)).toBe(5000);
    expect(refundAmount(5000, 0)).toBe(0);
  });
});
