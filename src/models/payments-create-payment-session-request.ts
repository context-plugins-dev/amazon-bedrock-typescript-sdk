import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionLimitsSchema, type SessionLimits } from "./session-limits.js";

export type PaymentsCreatePaymentSessionRequest = {
  /** The ARN of the payment manager that owns this session. */
  paymentManagerArn: string;
  limits?: SessionLimits;
  /** The session expiry time in minutes. Must be between 15 and 480 minutes. */
  expiryTimeInMinutes: number;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsCreatePaymentSessionRequestSchema: Schema<PaymentsCreatePaymentSessionRequest> =
  s.object<PaymentsCreatePaymentSessionRequest>(
    {
      paymentManagerArn: s.string(),
      limits: s.optional(s.lazy(() => sessionLimitsSchema)),
      expiryTimeInMinutes: s.int(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
