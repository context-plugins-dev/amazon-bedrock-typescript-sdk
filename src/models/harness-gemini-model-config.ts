import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessGeminiModelConfig = {
  /** The Gemini model ID. */
  modelId: string;
  /** The ARN of your Gemini API key on AgentCore Identity. */
  apiKeyArn: string;
  /** The maximum number of tokens to allow in the generated response per iteration. */
  maxTokens?: number;
  /** The temperature to set when calling the model. */
  temperature?: number;
  /** The topP set when calling the model. */
  topP?: number;
  /** The topK set when calling the model. */
  topK?: number;
  /** Provider-specific parameters passed through to the Gemini model provider unchanged. */
  additionalParams?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessGeminiModelConfigSchema: Schema<HarnessGeminiModelConfig> =
  s.object<HarnessGeminiModelConfig>(
    {
      modelId: s.string(),
      apiKeyArn: s.string(),
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      topK: s.optional(s.int()),
      additionalParams: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
