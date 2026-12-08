import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessLiteLlmModelConfig = {
  /** The LiteLLM model identifier (e.g., "anthropic/claude-3-sonnet"). */
  modelId: string;
  /** The ARN of the API key in AgentCore Identity for authenticating with the model provider. */
  apiKeyArn?: string;
  /** The base URL for the model provider's API endpoint. */
  apiBase?: string;
  /** The maximum number of tokens to allow in the generated response per iteration. */
  maxTokens?: number;
  /** The temperature to set when calling the model. */
  temperature?: number;
  /** The topP set when calling the model. */
  topP?: number;
  /** Provider-specific parameters passed through to the model provider unchanged. */
  additionalParams?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessLiteLlmModelConfigSchema: Schema<HarnessLiteLlmModelConfig> =
  s.object<HarnessLiteLlmModelConfig>(
    {
      modelId: s.string(),
      apiKeyArn: s.optional(s.string()),
      apiBase: s.optional(s.string()),
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      additionalParams: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
