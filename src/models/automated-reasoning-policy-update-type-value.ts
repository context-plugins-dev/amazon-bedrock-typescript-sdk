import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyUpdateTypeValue = {
  /** The current identifier or name of the type value to update. */
  value: string;
  /** The new identifier or name for the type value, if you want to rename it. */
  newValue?: string;
  /** The new description for the type value, replacing the previous description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateTypeValueSchema: Schema<AutomatedReasoningPolicyUpdateTypeValue> =
  s.object<AutomatedReasoningPolicyUpdateTypeValue>(
    {
      value: s.string(),
      newValue: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
