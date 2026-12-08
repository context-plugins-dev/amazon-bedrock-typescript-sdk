import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockConverseApiSchema,
  type ActionAmazonBedrockConverseApi,
} from "./action-amazon-bedrock-converse-api.js";
import {
  confidenceAmazonBedrockConverseApiSchema,
  type ConfidenceAmazonBedrockConverseApi,
} from "./confidence-amazon-bedrock-converse-api.js";
import { filterStrengthSchema, type FilterStrength } from "./filter-strength.js";
import {
  typeAmazonBedrockConverseApiSchema,
  type TypeAmazonBedrockConverseApi,
} from "./type-amazon-bedrock-converse-api.js";

export type BedrockRuntimeGuardrailContentFilter = {
  /** The guardrail type. */
  type: TypeAmazonBedrockConverseApi;
  /** The guardrail confidence. */
  confidence: ConfidenceAmazonBedrockConverseApi;
  /** The filter strength setting for the guardrail content filter. */
  filterStrength?: FilterStrength;
  /** The guardrail action. */
  action: ActionAmazonBedrockConverseApi;
  /** Indicates whether content that breaches the guardrail configuration is detected. */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRuntimeGuardrailContentFilterSchema: Schema<BedrockRuntimeGuardrailContentFilter> =
  s.object<BedrockRuntimeGuardrailContentFilter>(
    {
      type: typeAmazonBedrockConverseApiSchema,
      confidence: confidenceAmazonBedrockConverseApiSchema,
      filterStrength: s.optional(s.lazy(() => filterStrengthSchema)),
      action: actionAmazonBedrockConverseApiSchema,
      detected: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
