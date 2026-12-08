import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation = {
  /** The list of rule identifiers that the feedback applies to. */
  ruleIds?: string[];
  /**
   * The feedback information about rule performance, including suggestions for improvements or
   * corrections.
   */
  feedback: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateFromRuleFeedbackAnnotationSchema: Schema<AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation> =
  s.object<AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation>(
    {
      ruleIds: s.optional(s.array(s.string())),
      feedback: s.string(),
    },
    { additionalProperties: s.json() },
  );
