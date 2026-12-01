import { env } from "../../config/env";
import { MockProvider } from "./mock.provider";
import type { PaymentProvider } from "./types";

let instance: PaymentProvider | undefined;

export function getPaymentProvider(): PaymentProvider {
  if (instance) return instance;
  switch (env.PAYMENT_PROVIDER) {
    case "mock":
      instance = new MockProvider(env.PAYMENT_WEBHOOK_SECRET, env.CLIENT_URL);
      return instance;
    default:
      // Add a case per real gateway once the business decision (section 20 of the spec) is made.
      throw new Error(`Payment provider "${env.PAYMENT_PROVIDER}" is not implemented yet`);
  }
}
