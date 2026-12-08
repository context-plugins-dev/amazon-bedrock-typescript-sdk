import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentsGetPaymentInstrumentRequest = {
  /** The ARN of the payment manager that owns this payment instrument. */
  paymentManagerArn: string;
  /** The ID of the payment connector. */
  paymentConnectorId?: string;
  /** The ID of the payment instrument to retrieve. */
  paymentInstrumentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsGetPaymentInstrumentRequestSchema: Schema<PaymentsGetPaymentInstrumentRequest> =
  s.object<PaymentsGetPaymentInstrumentRequest>(
    {
      paymentManagerArn: s.string(),
      paymentConnectorId: s.optional(s.string()),
      paymentInstrumentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
