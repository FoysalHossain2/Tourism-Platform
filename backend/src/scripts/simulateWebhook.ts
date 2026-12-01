import mongoose from "mongoose";
import { connectDatabase, disconnectDatabase } from "../db";
import { env } from "../config/env";
import { Payment } from "../models/payment.model";
import { MockProvider } from "../services/payment/mock.provider";
import { randomUUID } from "crypto";

// Usage: npm run webhook:simulate -- <paymentId> [success|failed]
// Plays the role of the payment gateway: builds a payload, signs it, POSTs it to the real webhook endpoint.
(async () => {
  const [paymentId, outcome = "success"] = process.argv.slice(2);
  if (!paymentId) throw new Error("Usage: npm run webhook:simulate -- <paymentId> [success|failed]");
  await connectDatabase();
  const payment = await Payment.findById(paymentId);
  await disconnectDatabase();
  if (!payment) throw new Error("Payment not found");

  const provider = new MockProvider(env.PAYMENT_WEBHOOK_SECRET, env.CLIENT_URL);
  const body = JSON.stringify({
    eventId: `evt_${randomUUID()}`,
    type: outcome === "failed" ? "payment.failed" : "payment.succeeded",
    paymentId: payment.id, amount: payment.amount, currency: payment.currency,
    providerTransactionId: `mock_txn_${randomUUID().slice(0, 8)}`, paymentMethod: "mock_card",
    ...(outcome === "failed" ? { failureReason: "Card declined" } : {}),
  });
  const res = await fetch(`${env.API_BASE_URL}/payments/webhooks/mock`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-torisom-signature": provider.sign(body) },
    body,
  });
  console.log(res.status, await res.text());
})().catch((e) => { console.error(e.message); process.exit(1); });
