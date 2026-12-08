import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type SessionLimits = {
  maxSpendAmount: Amount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionLimitsSchema: Schema<SessionLimits> = s.object<SessionLimits>(
  {
    maxSpendAmount: amountSchema,
  },
  { additionalProperties: s.json() },
);
