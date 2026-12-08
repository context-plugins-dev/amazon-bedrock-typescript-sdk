import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type AvailableLimits = {
  availableSpendAmount?: Amount;
  /** The timestamp when the available limits were last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableLimitsSchema: Schema<AvailableLimits> = s.object<AvailableLimits>(
  {
    availableSpendAmount: s.optional(s.lazy(() => amountSchema)),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
