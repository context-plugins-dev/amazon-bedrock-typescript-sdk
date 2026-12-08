import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cryptoX402PaymentOutputSchema, type CryptoX402PaymentOutput } from "./crypto-x402-payment-output.js";
import { mppPaymentOutputSchema, type MppPaymentOutput } from "./mpp-payment-output.js";

/** Exactly one member is set. */
export type PaymentOutput = {
  cryptoX402?: CryptoX402PaymentOutput;
  mpp?: MppPaymentOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentOutputSchema: Schema<PaymentOutput> = s.object<PaymentOutput>(
  {
    cryptoX402: s.optional(s.lazy(() => cryptoX402PaymentOutputSchema)),
    mpp: s.optional(s.lazy(() => mppPaymentOutputSchema)),
  },
  { additionalProperties: s.json() },
);
