import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningFindingSchema,
  type GuardrailAutomatedReasoningFinding,
} from "./guardrail-automated-reasoning-finding.js";

export type GuardrailAutomatedReasoningPolicyAssessment = {
  /**
   * List of logical validation results produced by evaluating the input content against automated
   * reasoning policies.
   */
  findings?: GuardrailAutomatedReasoningFinding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningPolicyAssessmentSchema: Schema<GuardrailAutomatedReasoningPolicyAssessment> =
  s.object<GuardrailAutomatedReasoningPolicyAssessment>(
    {
      findings: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningFindingSchema))),
    },
    { additionalProperties: s.json() },
  );
