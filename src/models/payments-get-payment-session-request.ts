import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentsGetPaymentSessionRequest = {
  /** The ARN of the payment manager that owns this session. */
  paymentManagerArn: string;
  /** The ID of the payment session to retrieve. */
  paymentSessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsGetPaymentSessionRequestSchema: Schema<PaymentsGetPaymentSessionRequest> =
  s.object<PaymentsGetPaymentSessionRequest>(
    {
      paymentManagerArn: s.string(),
      paymentSessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
