export interface CheckoutInput {
  paymentId: string;
  bookingReference: string;
  amount: number; // minor units
  currency: string;
  customerEmail?: string;
}
export interface CheckoutResult {
  sessionId: string;
  checkoutUrl: string;
}
export interface WebhookEvent {
  eventId: string;
  type: "payment.succeeded" | "payment.failed";
  paymentId: string;
  providerTransactionId?: string;
  amount: number;
  currency: string;
  paymentMethod?: string;
  failureReason?: string;
}
export interface RefundInput {
  providerTransactionId: string;
  amount: number;
  currency: string;
  refundId: string;
  reason: string;
}

/** Implement this interface for each real gateway (SSLCommerz, bKash, Stripe...). */
export interface PaymentProvider {
  readonly name: string;
  createCheckout(input: CheckoutInput): Promise<CheckoutResult>;
  /** Must verify the signature over the RAW body. */
  verifyWebhook(rawBody: Buffer, signature: string | undefined): boolean;
  parseWebhook(rawBody: Buffer): WebhookEvent;
  refund(input: RefundInput): Promise<{ providerRefundId: string }>;
}
