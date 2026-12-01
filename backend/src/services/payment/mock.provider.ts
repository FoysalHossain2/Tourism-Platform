import crypto from "crypto";
import { z } from "zod";
import type { CheckoutInput, CheckoutResult, PaymentProvider, RefundInput, WebhookEvent } from "./types";

const eventSchema = z.object({
  eventId: z.string().min(1),
  type: z.enum(["payment.succeeded", "payment.failed"]),
  paymentId: z.string().min(1),
  providerTransactionId: z.string().optional(),
  amount: z.number().int().positive(),
  currency: z.string().length(3),
  paymentMethod: z.string().optional(),
  failureReason: z.string().optional(),
});

/** Development-only provider. Webhooks are signed with HMAC-SHA256 (header x-torisom-signature). */
export class MockProvider implements PaymentProvider {
  readonly name = "mock";
  constructor(private readonly webhookSecret: string, private readonly clientUrl: string) {}

  sign(raw: Buffer | string): string {
    return crypto.createHmac("sha256", this.webhookSecret).update(raw).digest("hex");
  }

  async createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    const sessionId = `mock_sess_${crypto.randomBytes(8).toString("hex")}`;
    return {
      sessionId,
      checkoutUrl: `${this.clientUrl}/payments/mock-checkout?session=${sessionId}&payment=${input.paymentId}`,
    };
  }

  verifyWebhook(rawBody: Buffer, signature: string | undefined): boolean {
    if (!signature) return false;
    const expected = Buffer.from(this.sign(rawBody));
    const given = Buffer.from(signature);
    return expected.length === given.length && crypto.timingSafeEqual(expected, given);
  }

  parseWebhook(rawBody: Buffer): WebhookEvent {
    return eventSchema.parse(JSON.parse(rawBody.toString("utf8")));
  }

  async refund(_input: RefundInput) {
    return { providerRefundId: `mock_refund_${crypto.randomBytes(8).toString("hex")}` };
  }
}
