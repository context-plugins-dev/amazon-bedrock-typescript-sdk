import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDefinitionTypeValue = {
  /** The actual value or identifier for this type value. */
  value: string;
  /**
   * A human-readable description explaining what this type value represents and when it should be
   * used.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionTypeValueSchema: Schema<AutomatedReasoningPolicyDefinitionTypeValue> =
  s.object<AutomatedReasoningPolicyDefinitionTypeValue>(
    {
      value: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
