import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyAddTypeValue = {
  /** The identifier or name of the new value to add to the type. */
  value: string;
  /** A description of what this new type value represents and when it should be used. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddTypeValueSchema: Schema<AutomatedReasoningPolicyAddTypeValue> =
  s.object<AutomatedReasoningPolicyAddTypeValue>(
    {
      value: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
