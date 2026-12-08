import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Amount = {
  /** The numeric value of the amount. */
  value: string;
  /** The currency code for the amount. @default "USD" */
  currency?: "USD";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amountSchema: Schema<Amount> = s.object<Amount>(
  {
    value: s.string(),
    currency: s.defaulted(s.literal("USD"), "USD"),
  },
  { additionalProperties: s.json() },
);
