import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of recommendation to generate. Valid values are SYSTEM_PROMPT_RECOMMENDATION for system
 * prompt optimization or TOOL_DESCRIPTION_RECOMMENDATION for tool description optimization.
 */
export const TypeRecommendationsRequest = {
  SystemPromptRecommendation: "SYSTEM_PROMPT_RECOMMENDATION",
  ToolDescriptionRecommendation: "TOOL_DESCRIPTION_RECOMMENDATION",
} as const;
export type TypeRecommendationsRequest =
  | (typeof TypeRecommendationsRequest)[keyof typeof TypeRecommendationsRequest]
  | (string & {});

export const typeRecommendationsRequestSchema: EnumSchema<TypeRecommendationsRequest> =
  s.enumOf<TypeRecommendationsRequest>(TypeRecommendationsRequest);
