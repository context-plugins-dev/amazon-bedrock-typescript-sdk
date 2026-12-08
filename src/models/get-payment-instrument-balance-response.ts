import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tokenBalanceSchema, type TokenBalance } from "./token-balance.js";

export type GetPaymentInstrumentBalanceResponse = {
  /** The ID of the payment instrument. */
  paymentInstrumentId: string;
  tokenBalance: TokenBalance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPaymentInstrumentBalanceResponseSchema: Schema<GetPaymentInstrumentBalanceResponse> =
  s.object<GetPaymentInstrumentBalanceResponse>(
    {
      paymentInstrumentId: s.string(),
      tokenBalance: tokenBalanceSchema,
    },
    { additionalProperties: s.json() },
  );
