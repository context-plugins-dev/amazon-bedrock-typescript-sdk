import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationConfigSchema, type RecommendationConfig } from "./recommendation-config.js";
import {
  statusStartRecommendationResponseSchema,
  type StatusStartRecommendationResponse,
} from "./status-start-recommendation-response.js";
import {
  typeAmazonBedrockRecommendationsApiSchema,
  type TypeAmazonBedrockRecommendationsApi,
} from "./type-amazon-bedrock-recommendations-api.js";

export type StartRecommendationResponse = {
  /** The unique identifier of the created recommendation. */
  recommendationId: string;
  /** The Amazon Resource Name (ARN) of the created recommendation. */
  recommendationArn: string;
  /** The name of the recommendation. */
  name: string;
  /** The description of the recommendation. */
  description?: string;
  /** The type of recommendation. */
  type: TypeAmazonBedrockRecommendationsApi;
  /** Exactly one member is set. */
  recommendationConfig: RecommendationConfig;
  /** The status of the recommendation. */
  status: StatusStartRecommendationResponse;
  /** The timestamp when the recommendation was created. */
  createdAt: string;
  /** The timestamp when the recommendation was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRecommendationResponseSchema: Schema<StartRecommendationResponse> =
  s.object<StartRecommendationResponse>(
    {
      recommendationId: s.string(),
      recommendationArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      type: typeAmazonBedrockRecommendationsApiSchema,
      recommendationConfig: recommendationConfigSchema,
      status: statusStartRecommendationResponseSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
