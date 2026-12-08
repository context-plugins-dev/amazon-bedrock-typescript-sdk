import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlFilterValue = {
  /** The string value for text-based filtering. */
  stringValue?: string;
  /** The numeric value for numerical filtering and comparisons. */
  doubleValue?: number;
  /** The boolean value for true/false filtering conditions. */
  booleanValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlFilterValueSchema: Schema<BedrockAgentcoreControlFilterValue> =
  s.object<BedrockAgentcoreControlFilterValue>(
    {
      stringValue: s.optional(s.string()),
      doubleValue: s.optional(s.float64()),
      booleanValue: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
