import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the payment connector, which determines the payment provider integration. */
export const TypeGetPaymentConnectorResponse = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypeGetPaymentConnectorResponse =
  | (typeof TypeGetPaymentConnectorResponse)[keyof typeof TypeGetPaymentConnectorResponse]
  | (string & {});

export const typeGetPaymentConnectorResponseSchema: EnumSchema<TypeGetPaymentConnectorResponse> =
  s.enumOf<TypeGetPaymentConnectorResponse>(TypeGetPaymentConnectorResponse);
