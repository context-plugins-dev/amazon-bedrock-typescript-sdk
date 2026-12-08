import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appliedGuardrailDetailsSchema, type AppliedGuardrailDetails } from "./applied-guardrail-details.js";
import {
  guardrailAutomatedReasoningPolicyAssessmentSchema,
  type GuardrailAutomatedReasoningPolicyAssessment,
} from "./guardrail-automated-reasoning-policy-assessment.js";
import {
  guardrailContentPolicyAssessmentSchema,
  type GuardrailContentPolicyAssessment,
} from "./guardrail-content-policy-assessment.js";
import {
  guardrailContextualGroundingPolicyAssessmentSchema,
  type GuardrailContextualGroundingPolicyAssessment,
} from "./guardrail-contextual-grounding-policy-assessment.js";
import {
  guardrailInvocationMetricsSchema,
  type GuardrailInvocationMetrics,
} from "./guardrail-invocation-metrics.js";
import {
  guardrailSensitiveInformationPolicyAssessmentSchema,
  type GuardrailSensitiveInformationPolicyAssessment,
} from "./guardrail-sensitive-information-policy-assessment.js";
import {
  guardrailTopicPolicyAssessmentSchema,
  type GuardrailTopicPolicyAssessment,
} from "./guardrail-topic-policy-assessment.js";
import {
  guardrailWordPolicyAssessmentSchema,
  type GuardrailWordPolicyAssessment,
} from "./guardrail-word-policy-assessment.js";

export type GuardrailAssessment = {
  topicPolicy?: GuardrailTopicPolicyAssessment;
  contentPolicy?: GuardrailContentPolicyAssessment;
  wordPolicy?: GuardrailWordPolicyAssessment;
  sensitiveInformationPolicy?: GuardrailSensitiveInformationPolicyAssessment;
  contextualGroundingPolicy?: GuardrailContextualGroundingPolicyAssessment;
  automatedReasoningPolicy?: GuardrailAutomatedReasoningPolicyAssessment;
  invocationMetrics?: GuardrailInvocationMetrics;
  appliedGuardrailDetails?: AppliedGuardrailDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAssessmentSchema: Schema<GuardrailAssessment> = s.object<GuardrailAssessment>(
  {
    topicPolicy: s.optional(s.lazy(() => guardrailTopicPolicyAssessmentSchema)),
    contentPolicy: s.optional(s.lazy(() => guardrailContentPolicyAssessmentSchema)),
    wordPolicy: s.optional(s.lazy(() => guardrailWordPolicyAssessmentSchema)),
    sensitiveInformationPolicy: s.optional(s.lazy(() => guardrailSensitiveInformationPolicyAssessmentSchema)),
    contextualGroundingPolicy: s.optional(s.lazy(() => guardrailContextualGroundingPolicyAssessmentSchema)),
    automatedReasoningPolicy: s.optional(s.lazy(() => guardrailAutomatedReasoningPolicyAssessmentSchema)),
    invocationMetrics: s.optional(s.lazy(() => guardrailInvocationMetricsSchema)),
    appliedGuardrailDetails: s.optional(s.lazy(() => appliedGuardrailDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
