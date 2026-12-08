import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAmazonBedrockDataAutomationProjectsApi = {
  AudioContentModeration: "AUDIO_CONTENT_MODERATION",
  Transcript: "TRANSCRIPT",
  TopicContentModeration: "TOPIC_CONTENT_MODERATION",
} as const;
export type TypeAmazonBedrockDataAutomationProjectsApi =
  | (typeof TypeAmazonBedrockDataAutomationProjectsApi)[keyof typeof TypeAmazonBedrockDataAutomationProjectsApi]
  | (string & {});

export const typeAmazonBedrockDataAutomationProjectsApiSchema: EnumSchema<TypeAmazonBedrockDataAutomationProjectsApi> =
  s.enumOf<TypeAmazonBedrockDataAutomationProjectsApi>(TypeAmazonBedrockDataAutomationProjectsApi);
