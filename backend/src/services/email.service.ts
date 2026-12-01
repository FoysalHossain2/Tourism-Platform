import { logger } from "../utils/logger";

export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
}

/**
 * Email delivery placeholder. Right now it only logs (the queue/worker layer is intentionally skipped).
 * To go live: add nodemailer (or a provider SDK), read SMTP_* from env, and send here.
 * Never let a failed email break a booking or payment flow: callers should not await-fail on this.
 */
export async function sendEmail(msg: EmailMessage): Promise<void> {
  try {
    logger.info({ to: msg.to, subject: msg.subject, body: msg.text }, "[email:stub] message not sent (no SMTP configured)");
  } catch (err) {
    logger.error({ err }, "Failed to send email");
  }
}
