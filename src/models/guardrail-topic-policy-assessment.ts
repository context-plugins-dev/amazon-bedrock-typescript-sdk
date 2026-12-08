import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimeGuardrailTopicSchema,
  type BedrockRuntimeGuardrailTopic,
} from "./bedrock-runtime-guardrail-topic.js";

export type GuardrailTopicPolicyAssessment = {
  /** The topics in the assessment. */
  topics: BedrockRuntimeGuardrailTopic[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTopicPolicyAssessmentSchema: Schema<GuardrailTopicPolicyAssessment> =
  s.object<GuardrailTopicPolicyAssessment>(
    {
      topics: s.array(s.lazy(() => bedrockRuntimeGuardrailTopicSchema)),
    },
    { additionalProperties: s.json() },
  );
