import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGuardrailContentFilterSchema,
  type BedrockAgentRuntimeGuardrailContentFilter,
} from "./bedrock-agent-runtime-guardrail-content-filter.js";

export type BedrockAgentRuntimeGuardrailContentPolicyAssessment = {
  /** The filter details of the policy assessment used in the Guardrails filter. */
  filters?: BedrockAgentRuntimeGuardrailContentFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailContentPolicyAssessmentSchema: Schema<BedrockAgentRuntimeGuardrailContentPolicyAssessment> =
  s.object<BedrockAgentRuntimeGuardrailContentPolicyAssessment>(
    {
      filters: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailContentFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
