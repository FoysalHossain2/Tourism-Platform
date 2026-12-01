import type { Request, Response, RequestHandler } from "express";
import { asyncHandler, created, ok } from "../utils/http";
import { Errors } from "../utils/errors";
import { audit } from "../services/audit.service";
import { AgencyMember } from "../models/agencyMember.model";
import { Payment } from "../models/payment.model";
import { handleWebhook, startCheckout as serviceStartCheckout } from "../services/payments.service";
import { createRefund as serviceCreateRefund, processRefund, refundableAmount } from "../services/refund.service";

/** Mounted in app.ts BEFORE express.json(): the signature is computed over the raw bytes. */
export const webhookHandler: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await handleWebhook(req.params.provider, req.body as Buffer, req.header("x-torisom-signature"));
  res.status(200).json({ success: true, data: result });
});

export const startCheckout = asyncHandler(async (req: Request, res: Response) => {
  const payment = await serviceStartCheckout(req.user!.id, req.body.bookingId);
  created(res, { payment });
});

export const getPaymentById = asyncHandler(async (req: Request, res: Response) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) throw Errors.notFound("Payment not found");
  const u = req.user!;
  const allowed = u.role === "admin" || payment.tourist.toString() === u.id ||
    (u.role === "agency" && !!(await AgencyMember.exists({ user: u.id, agency: payment.agency, status: "active" })));
  if (!allowed) throw Errors.notFound("Payment not found");
  ok(res, { payment });
});

export const createRefund = asyncHandler(async (req: Request, res: Response) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) throw Errors.notFound("Payment not found");
  if (req.user!.role === "agency") {
    const member = await AgencyMember.findOne({ user: req.user!.id, agency: payment.agency, status: "active" });
    if (!member) throw Errors.notFound("Payment not found");
    if (member.memberRole === "staff") throw Errors.forbidden("Your agency role does not allow refunds");
  }
  const amount = req.body.amount ?? (await refundableAmount(payment.id));
  const refund = await serviceCreateRefund({ paymentId: payment.id, amount, reason: req.body.reason, requestedBy: req.user!.id });
  await audit(req, "payment.refund.requested", "payment", payment.id, undefined, { refundId: refund.id, amount });
  const processed = await processRefund(refund.id);
  created(res, { refund: processed ?? refund });
});

export default { webhookHandler, startCheckout, getPaymentById, createRefund };

