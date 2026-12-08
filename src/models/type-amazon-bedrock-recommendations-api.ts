import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of recommendation. */
export const TypeAmazonBedrockRecommendationsApi = {
  SystemPromptRecommendation: "SYSTEM_PROMPT_RECOMMENDATION",
  ToolDescriptionRecommendation: "TOOL_DESCRIPTION_RECOMMENDATION",
} as const;
export type TypeAmazonBedrockRecommendationsApi =
  | (typeof TypeAmazonBedrockRecommendationsApi)[keyof typeof TypeAmazonBedrockRecommendationsApi]
  | (string & {});

export const typeAmazonBedrockRecommendationsApiSchema: EnumSchema<TypeAmazonBedrockRecommendationsApi> =
  s.enumOf<TypeAmazonBedrockRecommendationsApi>(TypeAmazonBedrockRecommendationsApi);
