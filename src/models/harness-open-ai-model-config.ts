import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiFormatHarnessOpenAiModelConfigSchema,
  type ApiFormatHarnessOpenAiModelConfig,
} from "./api-format-harness-open-ai-model-config.js";

export type HarnessOpenAiModelConfig = {
  /** The OpenAI model ID. */
  modelId: string;
  /** The ARN of your OpenAI API key on AgentCore Identity. */
  apiKeyArn: string;
  /** Optional custom endpoint URL for an OpenAI-compatible endpoint. */
  apiBase?: string;
  /** The maximum number of tokens to allow in the generated response per iteration. */
  maxTokens?: number;
  /** The temperature to set when calling the model. */
  temperature?: number;
  /** The topP set when calling the model. */
  topP?: number;
  /** The API format to use when calling the OpenAI provider. */
  apiFormat?: ApiFormatHarnessOpenAiModelConfig;
  /** Provider-specific parameters passed through to the model provider unchanged. */
  additionalParams?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessOpenAiModelConfigSchema: Schema<HarnessOpenAiModelConfig> =
  s.object<HarnessOpenAiModelConfig>(
    {
      modelId: s.string(),
      apiKeyArn: s.string(),
      apiBase: s.optional(s.string()),
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      apiFormat: s.optional(s.lazy(() => apiFormatHarnessOpenAiModelConfigSchema)),
      additionalParams: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
