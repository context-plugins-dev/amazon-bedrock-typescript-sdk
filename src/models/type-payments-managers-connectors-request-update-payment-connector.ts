import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated type of the payment connector. */
export const TypePaymentsManagersConnectorsRequestUpdatePaymentConnector = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypePaymentsManagersConnectorsRequestUpdatePaymentConnector =
  | (typeof TypePaymentsManagersConnectorsRequestUpdatePaymentConnector)[keyof typeof TypePaymentsManagersConnectorsRequestUpdatePaymentConnector]
  | (string & {});

export const typePaymentsManagersConnectorsRequestUpdatePaymentConnectorSchema: EnumSchema<TypePaymentsManagersConnectorsRequestUpdatePaymentConnector> =
  s.enumOf<TypePaymentsManagersConnectorsRequestUpdatePaymentConnector>(
    TypePaymentsManagersConnectorsRequestUpdatePaymentConnector,
  );
