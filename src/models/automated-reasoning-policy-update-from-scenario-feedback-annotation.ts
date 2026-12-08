import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation = {
  /** The list of rule identifiers that were involved in the scenario being evaluated. */
  ruleIds?: string[];
  /** The logical expression that defines the test scenario that generated this feedback. */
  scenarioExpression: string;
  /**
   * The feedback information about scenario performance, including any issues or improvements
   * identified.
   */
  feedback?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateFromScenarioFeedbackAnnotationSchema: Schema<AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation> =
  s.object<AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation>(
    {
      ruleIds: s.optional(s.array(s.string())),
      scenarioExpression: s.string(),
      feedback: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
