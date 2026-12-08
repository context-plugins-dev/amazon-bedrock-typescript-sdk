import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDefinitionVariable = {
  /**
   * The name of the variable. Use descriptive names that clearly indicate the concept being
   * represented.
   */
  name: string;
  /**
   * The data type of the variable. Valid types include bool, int, real, enum, and custom types that
   * you can provide.
   */
  type: string;
  /**
   * The description of the variable that explains what it represents and how users might refer to
   * it. Clear and comprehensive descriptions are essential for accurate natural language
   * translation.
   */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionVariableSchema: Schema<AutomatedReasoningPolicyDefinitionVariable> =
  s.object<AutomatedReasoningPolicyDefinitionVariable>(
    {
      name: s.string(),
      type: s.string(),
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
