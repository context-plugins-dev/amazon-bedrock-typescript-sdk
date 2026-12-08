import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailContentFilterSchema,
  type ActionBedrockAgentRuntimeGuardrailContentFilter,
} from "./action-bedrock-agent-runtime-guardrail-content-filter.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import {
  typeBedrockAgentRuntimeGuardrailContentFilterSchema,
  type TypeBedrockAgentRuntimeGuardrailContentFilter,
} from "./type-bedrock-agent-runtime-guardrail-content-filter.js";

export type BedrockAgentRuntimeGuardrailContentFilter = {
  /** The type of content detected in the filter by the Guardrail. */
  type?: TypeBedrockAgentRuntimeGuardrailContentFilter;
  /** The confidence level regarding the content detected in the filter by the Guardrail. */
  confidence?: Confidence;
  /** The action placed on the content by the Guardrail filter. */
  action?: ActionBedrockAgentRuntimeGuardrailContentFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailContentFilterSchema: Schema<BedrockAgentRuntimeGuardrailContentFilter> =
  s.object<BedrockAgentRuntimeGuardrailContentFilter>(
    {
      type: s.optional(s.lazy(() => typeBedrockAgentRuntimeGuardrailContentFilterSchema)),
      confidence: s.optional(s.lazy(() => confidenceSchema)),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailContentFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
