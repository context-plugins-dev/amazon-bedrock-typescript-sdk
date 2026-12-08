import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyAddRuleAnnotation = {
  /**
   * The formal logical expression that defines the rule, using mathematical notation and
   * referencing policy variables and types.
   */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddRuleAnnotationSchema: Schema<AutomatedReasoningPolicyAddRuleAnnotation> =
  s.object<AutomatedReasoningPolicyAddRuleAnnotation>(
    {
      expression: s.string(),
    },
    { additionalProperties: s.json() },
  );
