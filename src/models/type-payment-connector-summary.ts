import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the payment connector, which determines the payment provider integration. */
export const TypePaymentConnectorSummary = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypePaymentConnectorSummary =
  | (typeof TypePaymentConnectorSummary)[keyof typeof TypePaymentConnectorSummary]
  | (string & {});

export const typePaymentConnectorSummarySchema: EnumSchema<TypePaymentConnectorSummary> =
  s.enumOf<TypePaymentConnectorSummary>(TypePaymentConnectorSummary);
