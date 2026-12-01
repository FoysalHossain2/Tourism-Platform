import { Schema, model } from "mongoose";
import { PAYMENT_STATUS, REFUND_STATUS } from "../constants";

const paymentSchema = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    tourist: { type: Schema.Types.ObjectId, ref: "User", required: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    provider: { type: String, required: true },
    providerSessionId: String,
    providerTransactionId: String,
    checkoutUrl: String,
    amount: { type: Number, required: true, min: 1 }, // minor units
    currency: { type: String, required: true },
    status: { type: String, enum: PAYMENT_STATUS, default: "pending", required: true },
    paymentMethod: String,
    paidAt: Date,
    failureReason: String,
  },
  { timestamps: true },
);
paymentSchema.index({ booking: 1, createdAt: -1 });
paymentSchema.index({ agency: 1, status: 1, paidAt: -1 });
paymentSchema.index({ providerTransactionId: 1 }, { sparse: true });
// Only one open (pending) payment attempt per booking
paymentSchema.index({ booking: 1 }, { unique: true, partialFilterExpression: { status: "pending" } });

export const Payment = model("Payment", paymentSchema);

const paymentEventSchema = new Schema(
  {
    eventId: { type: String, required: true, unique: true }, // webhook idempotency
    provider: { type: String, required: true },
    type: { type: String, required: true },
    payment: { type: Schema.Types.ObjectId, ref: "Payment", required: true },
  },
  { timestamps: true },
);
export const PaymentEvent = model("PaymentEvent", paymentEventSchema);

const refundSchema = new Schema(
  {
    payment: { type: Schema.Types.ObjectId, ref: "Payment", required: true, index: true },
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true, index: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, required: true },
    reason: { type: String, required: true },
    providerRefundId: String,
    status: { type: String, enum: REFUND_STATUS, default: "pending", required: true },
    failureReason: String,
    requestedBy: { type: Schema.Types.ObjectId, ref: "User" },
    processedAt: Date,
  },
  { timestamps: true },
);
export const Refund = model("Refund", refundSchema);

export default Payment;
