import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CryptoX402PaymentInput = {
  /** The version of the X402 protocol. */
  version: string;
  /** The X402 payment payload. */
  payload: Record<string, unknown>;
  /**
   * The maximum on-chain Permit2 allowance to grant before signing the payment authorization, in
   * the asset's smallest denomination. This field is valid only for the upto (metered) scheme;
   * supplying it for the exact scheme returns a validation error. When set, the service approves an
   * ERC-20 allowance for this amount before processing the payment. The approval sets, rather than
   * adds to, the wallet's allowance. Set this field only when the wallet needs approving, for
   * example on its first upto payment, to avoid a redundant on-chain transaction. Omit the field to
   * skip allowance handling. This is the de
   */
  permit2AllowanceLimit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoX402PaymentInputSchema: Schema<CryptoX402PaymentInput> = s.object<CryptoX402PaymentInput>(
  {
    version: s.string(),
    payload: s.record(s.string(), s.unknown()),
    permit2AllowanceLimit: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
