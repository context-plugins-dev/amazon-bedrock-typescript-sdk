import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGuardrailContentPolicyAssessmentSchema,
  type BedrockAgentRuntimeGuardrailContentPolicyAssessment,
} from "./bedrock-agent-runtime-guardrail-content-policy-assessment.js";
import {
  bedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessmentSchema,
  type BedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessment,
} from "./bedrock-agent-runtime-guardrail-sensitive-information-policy-assessment.js";
import {
  bedrockAgentRuntimeGuardrailTopicPolicyAssessmentSchema,
  type BedrockAgentRuntimeGuardrailTopicPolicyAssessment,
} from "./bedrock-agent-runtime-guardrail-topic-policy-assessment.js";
import {
  bedrockAgentRuntimeGuardrailWordPolicyAssessmentSchema,
  type BedrockAgentRuntimeGuardrailWordPolicyAssessment,
} from "./bedrock-agent-runtime-guardrail-word-policy-assessment.js";

export type BedrockAgentRuntimeGuardrailAssessment = {
  topicPolicy?: BedrockAgentRuntimeGuardrailTopicPolicyAssessment;
  contentPolicy?: BedrockAgentRuntimeGuardrailContentPolicyAssessment;
  wordPolicy?: BedrockAgentRuntimeGuardrailWordPolicyAssessment;
  sensitiveInformationPolicy?: BedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailAssessmentSchema: Schema<BedrockAgentRuntimeGuardrailAssessment> =
  s.object<BedrockAgentRuntimeGuardrailAssessment>(
    {
      topicPolicy: s.optional(s.lazy(() => bedrockAgentRuntimeGuardrailTopicPolicyAssessmentSchema)),
      contentPolicy: s.optional(s.lazy(() => bedrockAgentRuntimeGuardrailContentPolicyAssessmentSchema)),
      wordPolicy: s.optional(s.lazy(() => bedrockAgentRuntimeGuardrailWordPolicyAssessmentSchema)),
      sensitiveInformationPolicy: s.optional(
        s.lazy(() => bedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessmentSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
