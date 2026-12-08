import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailContentFilterSchema,
  type ActionBedrockAgentRuntimeGuardrailContentFilter,
} from "./action-bedrock-agent-runtime-guardrail-content-filter.js";
import {
  confidenceBedrockAgentRuntimeGuardrailContentFilterSchema,
  type ConfidenceBedrockAgentRuntimeGuardrailContentFilter,
} from "./confidence-bedrock-agent-runtime-guardrail-content-filter.js";
import {
  typeBedrockAgentRuntimeGuardrailContentFilterSchema,
  type TypeBedrockAgentRuntimeGuardrailContentFilter,
} from "./type-bedrock-agent-runtime-guardrail-content-filter.js";

export type BedrockAgentRuntimeGuardrailContentFilterAmazonBedrockOperationsApi = {
  /** The type of content detected in the filter by the Guardrail. */
  type?: TypeBedrockAgentRuntimeGuardrailContentFilter;
  /** The confidence level regarding the content detected in the filter by the Guardrail. */
  confidence?: ConfidenceBedrockAgentRuntimeGuardrailContentFilter;
  /** The action placed on the content by the Guardrail filter. */
  action?: ActionBedrockAgentRuntimeGuardrailContentFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailContentFilterAmazonBedrockOperationsApiSchema: Schema<BedrockAgentRuntimeGuardrailContentFilterAmazonBedrockOperationsApi> =
  s.object<BedrockAgentRuntimeGuardrailContentFilterAmazonBedrockOperationsApi>(
    {
      type: s.optional(s.lazy(() => typeBedrockAgentRuntimeGuardrailContentFilterSchema)),
      confidence: s.optional(s.lazy(() => confidenceBedrockAgentRuntimeGuardrailContentFilterSchema)),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailContentFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
