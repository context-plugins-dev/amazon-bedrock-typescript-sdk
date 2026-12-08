import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimeGuardrailContextualGroundingFilterSchema,
  type BedrockRuntimeGuardrailContextualGroundingFilter,
} from "./bedrock-runtime-guardrail-contextual-grounding-filter.js";

export type GuardrailContextualGroundingPolicyAssessment = {
  /** The filter details for the guardrails contextual grounding filter. */
  filters?: BedrockRuntimeGuardrailContextualGroundingFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingPolicyAssessmentSchema: Schema<GuardrailContextualGroundingPolicyAssessment> =
  s.object<GuardrailContextualGroundingPolicyAssessment>(
    {
      filters: s.optional(s.array(s.lazy(() => bedrockRuntimeGuardrailContextualGroundingFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
