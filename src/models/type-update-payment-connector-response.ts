import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the updated payment connector. */
export const TypeUpdatePaymentConnectorResponse = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypeUpdatePaymentConnectorResponse =
  | (typeof TypeUpdatePaymentConnectorResponse)[keyof typeof TypeUpdatePaymentConnectorResponse]
  | (string & {});

export const typeUpdatePaymentConnectorResponseSchema: EnumSchema<TypeUpdatePaymentConnectorResponse> =
  s.enumOf<TypeUpdatePaymentConnectorResponse>(TypeUpdatePaymentConnectorResponse);
