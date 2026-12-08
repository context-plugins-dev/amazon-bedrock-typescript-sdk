import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FilterValue = {
  /** A string value for text-based filtering. */
  stringValue?: string;
  /** A numeric value for numerical filtering and comparisons. */
  doubleValue?: number;
  /** A boolean value for true/false filtering conditions. */
  booleanValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterValueSchema: Schema<FilterValue> = s.object<FilterValue>(
  {
    stringValue: s.optional(s.string()),
    doubleValue: s.optional(s.float64()),
    booleanValue: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
