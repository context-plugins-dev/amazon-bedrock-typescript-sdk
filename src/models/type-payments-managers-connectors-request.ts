import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of payment connector, which determines the payment provider integration. */
export const TypePaymentsManagersConnectorsRequest = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypePaymentsManagersConnectorsRequest =
  | (typeof TypePaymentsManagersConnectorsRequest)[keyof typeof TypePaymentsManagersConnectorsRequest]
  | (string & {});

export const typePaymentsManagersConnectorsRequestSchema: EnumSchema<TypePaymentsManagersConnectorsRequest> =
  s.enumOf<TypePaymentsManagersConnectorsRequest>(TypePaymentsManagersConnectorsRequest);
