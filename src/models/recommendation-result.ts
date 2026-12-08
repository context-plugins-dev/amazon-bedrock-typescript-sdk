import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  systemPromptRecommendationResultSchema,
  type SystemPromptRecommendationResult,
} from "./system-prompt-recommendation-result.js";
import {
  toolDescriptionRecommendationResultSchema,
  type ToolDescriptionRecommendationResult,
} from "./tool-description-recommendation-result.js";

/** Exactly one member is set. */
export type RecommendationResult = {
  systemPromptRecommendationResult?: SystemPromptRecommendationResult;
  toolDescriptionRecommendationResult?: ToolDescriptionRecommendationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationResultSchema: Schema<RecommendationResult> = s.object<RecommendationResult>(
  {
    systemPromptRecommendationResult: s.optional(s.lazy(() => systemPromptRecommendationResultSchema)),
    toolDescriptionRecommendationResult: s.optional(s.lazy(() => toolDescriptionRecommendationResultSchema)),
  },
  { additionalProperties: s.json() },
);
