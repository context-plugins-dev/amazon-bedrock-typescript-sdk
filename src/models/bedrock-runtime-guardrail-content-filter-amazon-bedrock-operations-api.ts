import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockRuntimeGuardrailContentFilterSchema,
  type ActionBedrockRuntimeGuardrailContentFilter,
} from "./action-bedrock-runtime-guardrail-content-filter.js";
import {
  confidenceAmazonBedrockConverseApiSchema,
  type ConfidenceAmazonBedrockConverseApi,
} from "./confidence-amazon-bedrock-converse-api.js";
import { filterStrengthSchema, type FilterStrength } from "./filter-strength.js";
import {
  typeBedrockRuntimeGuardrailContentFilterSchema,
  type TypeBedrockRuntimeGuardrailContentFilter,
} from "./type-bedrock-runtime-guardrail-content-filter.js";

export type BedrockRuntimeGuardrailContentFilterAmazonBedrockOperationsApi = {
  /** The guardrail type. */
  type: TypeBedrockRuntimeGuardrailContentFilter;
  /** The guardrail confidence. */
  confidence: ConfidenceAmazonBedrockConverseApi;
  /** The filter strength setting for the guardrail content filter. */
  filterStrength?: FilterStrength;
  /** The guardrail action. */
  action: ActionBedrockRuntimeGuardrailContentFilter;
  /** Indicates whether content that breaches the guardrail configuration is detected. */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRuntimeGuardrailContentFilterAmazonBedrockOperationsApiSchema: Schema<BedrockRuntimeGuardrailContentFilterAmazonBedrockOperationsApi> =
  s.object<BedrockRuntimeGuardrailContentFilterAmazonBedrockOperationsApi>(
    {
      type: typeBedrockRuntimeGuardrailContentFilterSchema,
      confidence: confidenceAmazonBedrockConverseApiSchema,
      filterStrength: s.optional(s.lazy(() => filterStrengthSchema)),
      action: actionBedrockRuntimeGuardrailContentFilterSchema,
      detected: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
