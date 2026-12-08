import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The API format to use when calling the OpenAI provider. */
export const ApiFormatHarnessOpenAiModelConfig = {
  ChatCompletions: "chat_completions",
  Responses: "responses",
} as const;
export type ApiFormatHarnessOpenAiModelConfig =
  | (typeof ApiFormatHarnessOpenAiModelConfig)[keyof typeof ApiFormatHarnessOpenAiModelConfig]
  | (string & {});

export const apiFormatHarnessOpenAiModelConfigSchema: EnumSchema<ApiFormatHarnessOpenAiModelConfig> =
  s.enumOf<ApiFormatHarnessOpenAiModelConfig>(ApiFormatHarnessOpenAiModelConfig);
