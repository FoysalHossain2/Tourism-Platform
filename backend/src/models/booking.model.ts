import { Schema, model } from "mongoose";
import { randomBytes } from "crypto";
import { BOOKING_PAYMENT_STATUS, BOOKING_STATUS } from "../constants";

const bookingSchema = new Schema(
  {
    bookingReference: { type: String, required: true, unique: true, default: () => `TRS-${randomBytes(5).toString("hex").toUpperCase()}` },
    tourist: { type: Schema.Types.ObjectId, ref: "User", required: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    package: { type: Schema.Types.ObjectId, ref: "TourPackage", required: true },
    departure: { type: Schema.Types.ObjectId, ref: "Departure", required: true },
    travelers: [
      { fullName: String, age: Number, gender: String, nationality: String, passportNumber: String, _id: false },
    ],
    travelerCount: { type: Number, required: true, min: 1 },
    contact: { email: String, phone: String },
    notes: String,
    priceSnapshot: {
      packageTitle: String,
      pricePerPerson: Number,
      currency: String,
      subtotal: Number,
      discount: { type: Number, default: 0 },
      total: Number,
      departureStart: Date,
      departureEnd: Date,
      cancellationPolicy: [{ hoursBeforeStart: Number, refundPercent: Number, _id: false }],
    },
    status: { type: String, enum: BOOKING_STATUS, default: "pending_payment", required: true },
    paymentStatus: { type: String, enum: BOOKING_PAYMENT_STATUS, default: "unpaid", required: true },
    expiresAt: Date,
    idempotencyKey: String,
    confirmedAt: Date,
    cancelledAt: Date,
    cancelReason: String,
    cancelledBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
bookingSchema.index({ tourist: 1, createdAt: -1 });
bookingSchema.index({ agency: 1, createdAt: -1 });
bookingSchema.index({ departure: 1, status: 1 });
bookingSchema.index({ status: 1, expiresAt: 1 });
bookingSchema.index(
  { tourist: 1, idempotencyKey: 1 },
  { unique: true, partialFilterExpression: { idempotencyKey: { $type: "string" } } },
);

export const Booking = model("Booking", bookingSchema);

export default Booking;
