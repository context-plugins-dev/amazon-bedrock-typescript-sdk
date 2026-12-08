import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentsDeletePaymentInstrumentRequest = {
  /** The payment manager ARN. Must match the instrument's paymentManagerArn. */
  paymentManagerArn: string;
  /** The payment connector ID. Must match the instrument's paymentConnectorId. */
  paymentConnectorId: string;
  /** The payment instrument ID to delete. */
  paymentInstrumentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsDeletePaymentInstrumentRequestSchema: Schema<PaymentsDeletePaymentInstrumentRequest> =
  s.object<PaymentsDeletePaymentInstrumentRequest>(
    {
      paymentManagerArn: s.string(),
      paymentConnectorId: s.string(),
      paymentInstrumentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
