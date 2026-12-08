import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockRecommendationsApiSchema,
  type StatusAmazonBedrockRecommendationsApi,
} from "./status-amazon-bedrock-recommendations-api.js";

export type DeleteRecommendationResponse = {
  /** The unique identifier of the deleted recommendation. */
  recommendationId: string;
  /** The status of the recommendation deletion operation. */
  status: StatusAmazonBedrockRecommendationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRecommendationResponseSchema: Schema<DeleteRecommendationResponse> =
  s.object<DeleteRecommendationResponse>(
    {
      recommendationId: s.string(),
      status: statusAmazonBedrockRecommendationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
