import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availableLimitsSchema, type AvailableLimits } from "./available-limits.js";
import { sessionLimitsSchema, type SessionLimits } from "./session-limits.js";

export type PaymentSession = {
  /** The unique identifier of the payment session. */
  paymentSessionId: string;
  /** The ARN of the payment manager that owns this session. */
  paymentManagerArn: string;
  limits?: SessionLimits;
  /** The user ID associated with this session. */
  userId: string;
  /** The session expiry time in minutes. */
  expiryTimeInMinutes: number;
  /** The timestamp when the session was created. */
  createdAt: Date;
  availableLimits?: AvailableLimits;
  /** The timestamp when the session was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentSessionSchema: Schema<PaymentSession> = s.object<PaymentSession>(
  {
    paymentSessionId: s.string(),
    paymentManagerArn: s.string(),
    limits: s.optional(s.lazy(() => sessionLimitsSchema)),
    userId: s.string(),
    expiryTimeInMinutes: s.int(),
    createdAt: s.dateTime(),
    availableLimits: s.optional(s.lazy(() => availableLimitsSchema)),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
