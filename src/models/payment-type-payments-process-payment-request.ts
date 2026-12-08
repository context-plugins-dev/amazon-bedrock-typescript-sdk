import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of payment to process. */
export const PaymentTypePaymentsProcessPaymentRequest = {
  CryptoX402: "CRYPTO_X402",
  Mpp: "MPP",
} as const;
export type PaymentTypePaymentsProcessPaymentRequest =
  | (typeof PaymentTypePaymentsProcessPaymentRequest)[keyof typeof PaymentTypePaymentsProcessPaymentRequest]
  | (string & {});

export const paymentTypePaymentsProcessPaymentRequestSchema: EnumSchema<PaymentTypePaymentsProcessPaymentRequest> =
  s.enumOf<PaymentTypePaymentsProcessPaymentRequest>(PaymentTypePaymentsProcessPaymentRequest);
