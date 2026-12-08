import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessBedrockModelConfigSchema,
  type HarnessBedrockModelConfig,
} from "./harness-bedrock-model-config.js";
import {
  harnessGeminiModelConfigSchema,
  type HarnessGeminiModelConfig,
} from "./harness-gemini-model-config.js";
import {
  harnessLiteLlmModelConfigSchema,
  type HarnessLiteLlmModelConfig,
} from "./harness-lite-llm-model-config.js";
import {
  harnessOpenAiModelConfigSchema,
  type HarnessOpenAiModelConfig,
} from "./harness-open-ai-model-config.js";

/** Exactly one member is set. */
export type HarnessModelConfiguration = {
  bedrockModelConfig?: HarnessBedrockModelConfig;
  openAiModelConfig?: HarnessOpenAiModelConfig;
  geminiModelConfig?: HarnessGeminiModelConfig;
  liteLlmModelConfig?: HarnessLiteLlmModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessModelConfigurationSchema: Schema<HarnessModelConfiguration> =
  s.object<HarnessModelConfiguration>(
    {
      bedrockModelConfig: s.optional(s.lazy(() => harnessBedrockModelConfigSchema)),
      openAiModelConfig: s.optional(s.lazy(() => harnessOpenAiModelConfigSchema)),
      geminiModelConfig: s.optional(s.lazy(() => harnessGeminiModelConfigSchema)),
      liteLlmModelConfig: s.optional(s.lazy(() => harnessLiteLlmModelConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
