import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyAddVariableAnnotation = {
  /**
   * The name of the new variable. This name will be used to reference the variable in rule
   * expressions.
   */
  name: string;
  /**
   * The type of the variable, which can be a built-in type (like string or number) or a custom type
   * defined in the policy.
   */
  type: string;
  /** A description of what the variable represents and how it should be used in rules. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddVariableAnnotationSchema: Schema<AutomatedReasoningPolicyAddVariableAnnotation> =
  s.object<AutomatedReasoningPolicyAddVariableAnnotation>(
    {
      name: s.string(),
      type: s.string(),
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
