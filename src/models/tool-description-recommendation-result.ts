import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationResultConfigurationBundleSchema,
  type RecommendationResultConfigurationBundle,
} from "./recommendation-result-configuration-bundle.js";
import { toolDescriptionOutputSchema, type ToolDescriptionOutput } from "./tool-description-output.js";

export type ToolDescriptionRecommendationResult = {
  /** The list of tools with their recommended descriptions. */
  tools?: ToolDescriptionOutput[];
  configurationBundle?: RecommendationResultConfigurationBundle;
  /** The error code if the recommendation failed. */
  errorCode?: string;
  /** The error message if the recommendation failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionRecommendationResultSchema: Schema<ToolDescriptionRecommendationResult> =
  s.object<ToolDescriptionRecommendationResult>(
    {
      tools: s.optional(s.array(s.lazy(() => toolDescriptionOutputSchema))),
      configurationBundle: s.optional(s.lazy(() => recommendationResultConfigurationBundleSchema)),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
