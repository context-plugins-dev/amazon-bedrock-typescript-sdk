import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of payment processed. */
export const PaymentType = {
  CryptoX402: "CRYPTO_X402",
  Mpp: "MPP",
} as const;
export type PaymentType = (typeof PaymentType)[keyof typeof PaymentType] | (string & {});

export const paymentTypeSchema: EnumSchema<PaymentType> = s.enumOf<PaymentType>(PaymentType);
