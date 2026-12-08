import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cryptoX402PaymentInputSchema, type CryptoX402PaymentInput } from "./crypto-x402-payment-input.js";
import { mppPaymentInputSchema, type MppPaymentInput } from "./mpp-payment-input.js";

/** Exactly one member is set. */
export type PaymentInput = {
  cryptoX402?: CryptoX402PaymentInput;
  mpp?: MppPaymentInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentInputSchema: Schema<PaymentInput> = s.object<PaymentInput>(
  {
    cryptoX402: s.optional(s.lazy(() => cryptoX402PaymentInputSchema)),
    mpp: s.optional(s.lazy(() => mppPaymentInputSchema)),
  },
  { additionalProperties: s.json() },
);
