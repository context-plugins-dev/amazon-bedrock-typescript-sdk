import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantFbsmblSchema, type StatusVariantFbsmbl } from "./status-variant-fbsmbl.js";
import {
  typeAmazonBedrockRecommendationsApiSchema,
  type TypeAmazonBedrockRecommendationsApi,
} from "./type-amazon-bedrock-recommendations-api.js";

export type RecommendationSummary = {
  /** The unique identifier of the recommendation. */
  recommendationId: string;
  /** The Amazon Resource Name (ARN) of the recommendation. */
  recommendationArn: string;
  /** The name of the recommendation. */
  name: string;
  /** The description of the recommendation. */
  description?: string;
  /** The type of recommendation. */
  type: TypeAmazonBedrockRecommendationsApi;
  /** The current status of the recommendation. */
  status: StatusVariantFbsmbl;
  /** The timestamp when the recommendation was created. */
  createdAt: string;
  /** The timestamp when the recommendation was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSummarySchema: Schema<RecommendationSummary> = s.object<RecommendationSummary>(
  {
    recommendationId: s.string(),
    recommendationArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    type: typeAmazonBedrockRecommendationsApiSchema,
    status: statusVariantFbsmblSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
