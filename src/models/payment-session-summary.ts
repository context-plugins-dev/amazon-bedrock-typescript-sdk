import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentSessionSummary = {
  /** The unique identifier of the payment session. */
  paymentSessionId: string;
  /** The ARN of the payment manager that owns this session. */
  paymentManagerArn: string;
  /** The user ID associated with this session. */
  userId: string;
  /** The session expiry time in minutes. */
  expiryTimeInMinutes: number;
  /** The timestamp when the session was created. */
  createdAt: Date;
  /** The timestamp when the session was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentSessionSummarySchema: Schema<PaymentSessionSummary> = s.object<PaymentSessionSummary>(
  {
    paymentSessionId: s.string(),
    paymentManagerArn: s.string(),
    userId: s.string(),
    expiryTimeInMinutes: s.int(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
