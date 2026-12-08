import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationConfigSchema, type RecommendationConfig } from "./recommendation-config.js";
import { recommendationResultSchema, type RecommendationResult } from "./recommendation-result.js";
import { statusVariantFbsmblSchema, type StatusVariantFbsmbl } from "./status-variant-fbsmbl.js";
import {
  typeAmazonBedrockRecommendationsApiSchema,
  type TypeAmazonBedrockRecommendationsApi,
} from "./type-amazon-bedrock-recommendations-api.js";

export type GetRecommendationResponse = {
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
  /** Exactly one member is set. */
  recommendationConfig: RecommendationConfig;
  /** The current status of the recommendation. */
  status: StatusVariantFbsmbl;
  /** The timestamp when the recommendation was created. */
  createdAt: string;
  /** The timestamp when the recommendation was last updated. */
  updatedAt: string;
  /** Exactly one member is set. */
  recommendationResult?: RecommendationResult;
  /** The ARN of the KMS key used to encrypt recommendation data. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationResponseSchema: Schema<GetRecommendationResponse> =
  s.object<GetRecommendationResponse>(
    {
      recommendationId: s.string(),
      recommendationArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      type: typeAmazonBedrockRecommendationsApiSchema,
      recommendationConfig: recommendationConfigSchema,
      status: statusVariantFbsmblSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
      recommendationResult: s.optional(s.lazy(() => recommendationResultSchema)),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
