import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimeGuardrailContentFilterSchema,
  type BedrockRuntimeGuardrailContentFilter,
} from "./bedrock-runtime-guardrail-content-filter.js";

export type GuardrailContentPolicyAssessment = {
  /** The content policy filters. */
  filters: BedrockRuntimeGuardrailContentFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContentPolicyAssessmentSchema: Schema<GuardrailContentPolicyAssessment> =
  s.object<GuardrailContentPolicyAssessment>(
    {
      filters: s.array(s.lazy(() => bedrockRuntimeGuardrailContentFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
