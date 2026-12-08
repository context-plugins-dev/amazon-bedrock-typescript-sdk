import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiFormatSchema, type ApiFormat } from "./api-format.js";

export type HarnessBedrockModelConfig = {
  /** The Bedrock model ID. */
  modelId: string;
  /** The maximum number of tokens to allow in the generated response per iteration. */
  maxTokens?: number;
  /** The temperature to set when calling the model. */
  temperature?: number;
  /** The topP set when calling the model. */
  topP?: number;
  /** The API format to use when calling the Bedrock provider. */
  apiFormat?: ApiFormat;
  /** Provider-specific parameters passed through to the model provider unchanged. */
  additionalParams?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessBedrockModelConfigSchema: Schema<HarnessBedrockModelConfig> =
  s.object<HarnessBedrockModelConfig>(
    {
      modelId: s.string(),
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      apiFormat: s.optional(s.lazy(() => apiFormatSchema)),
      additionalParams: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
