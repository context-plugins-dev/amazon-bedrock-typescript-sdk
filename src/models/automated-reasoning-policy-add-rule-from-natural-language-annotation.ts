import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation = {
  /**
   * The natural language description of the rule that should be converted into a formal logical
   * expression.
   */
  naturalLanguage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddRuleFromNaturalLanguageAnnotationSchema: Schema<AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation> =
  s.object<AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation>(
    {
      naturalLanguage: s.string(),
    },
    { additionalProperties: s.json() },
  );
