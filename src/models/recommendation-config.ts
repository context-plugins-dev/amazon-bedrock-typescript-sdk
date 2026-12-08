import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  systemPromptRecommendationConfigSchema,
  type SystemPromptRecommendationConfig,
} from "./system-prompt-recommendation-config.js";
import {
  toolDescriptionRecommendationConfigSchema,
  type ToolDescriptionRecommendationConfig,
} from "./tool-description-recommendation-config.js";

/** Exactly one member is set. */
export type RecommendationConfig = {
  systemPromptRecommendationConfig?: SystemPromptRecommendationConfig;
  toolDescriptionRecommendationConfig?: ToolDescriptionRecommendationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationConfigSchema: Schema<RecommendationConfig> = s.object<RecommendationConfig>(
  {
    systemPromptRecommendationConfig: s.optional(s.lazy(() => systemPromptRecommendationConfigSchema)),
    toolDescriptionRecommendationConfig: s.optional(s.lazy(() => toolDescriptionRecommendationConfigSchema)),
  },
  { additionalProperties: s.json() },
);
