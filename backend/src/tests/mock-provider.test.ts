import { describe, expect, it } from "vitest";
import { MockProvider } from "../services/payment/mock.provider";

const provider = new MockProvider("test_webhook_secret_123456", "http://localhost:3000");
const body = Buffer.from(JSON.stringify({
  eventId: "evt_1", type: "payment.succeeded", paymentId: "p1", amount: 1000, currency: "BDT",
}));

describe("MockProvider webhook verification", () => {
  it("accepts a correctly signed body", () => expect(provider.verifyWebhook(body, provider.sign(body))).toBe(true));
  it("rejects a missing signature", () => expect(provider.verifyWebhook(body, undefined)).toBe(false));
  it("rejects a tampered body", () => {
    const sig = provider.sign(body);
    expect(provider.verifyWebhook(Buffer.from(body.toString().replace("1000", "1")), sig)).toBe(false);
  });
  it("rejects a signature made with another secret", () => {
    const other = new MockProvider("another_secret_value_123456", "http://x");
    expect(provider.verifyWebhook(body, other.sign(body))).toBe(false);
  });
  it("parses and validates the payload", () => {
    expect(provider.parseWebhook(body).amount).toBe(1000);
    expect(() => provider.parseWebhook(Buffer.from('{"eventId":"x"}'))).toThrow();
  });
});
