import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentsDeletePaymentSessionRequest = {
  /** The payment manager ARN. Must match the session's paymentManagerArn. */
  paymentManagerArn: string;
  /** The payment session ID to delete. */
  paymentSessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsDeletePaymentSessionRequestSchema: Schema<PaymentsDeletePaymentSessionRequest> =
  s.object<PaymentsDeletePaymentSessionRequest>(
    {
      paymentManagerArn: s.string(),
      paymentSessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
