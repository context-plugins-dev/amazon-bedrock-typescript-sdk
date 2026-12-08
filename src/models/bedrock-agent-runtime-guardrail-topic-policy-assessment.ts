import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGuardrailTopicSchema,
  type BedrockAgentRuntimeGuardrailTopic,
} from "./bedrock-agent-runtime-guardrail-topic.js";

export type BedrockAgentRuntimeGuardrailTopicPolicyAssessment = {
  /** The topic details of the policy assessment used in the Guardrail. */
  topics?: BedrockAgentRuntimeGuardrailTopic[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailTopicPolicyAssessmentSchema: Schema<BedrockAgentRuntimeGuardrailTopicPolicyAssessment> =
  s.object<BedrockAgentRuntimeGuardrailTopicPolicyAssessment>(
    {
      topics: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailTopicSchema))),
    },
    { additionalProperties: s.json() },
  );
