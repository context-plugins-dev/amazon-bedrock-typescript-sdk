import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationConfigSchema, type RecommendationConfig } from "./recommendation-config.js";
import {
  typeRecommendationsRequestSchema,
  type TypeRecommendationsRequest,
} from "./type-recommendations-request.js";

export type RecommendationsRequest = {
  /** The name of the recommendation. Must be unique within your account. */
  name: string;
  /** The description of the recommendation. */
  description?: string;
  /**
   * The type of recommendation to generate. Valid values are SYSTEM_PROMPT_RECOMMENDATION for
   * system prompt optimization or TOOL_DESCRIPTION_RECOMMENDATION for tool description
   * optimization.
   */
  type: TypeRecommendationsRequest;
  /** Exactly one member is set. */
  recommendationConfig: RecommendationConfig;
  /**
   * The ARN of the KMS key used to encrypt recommendation data. If provided, customer data is
   * encrypted at rest with the specified key.
   */
  kmsKeyArn?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, the service ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** A map of tag keys and values to associate with the recommendation. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationsRequestSchema: Schema<RecommendationsRequest> = s.object<RecommendationsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    type: typeRecommendationsRequestSchema,
    recommendationConfig: recommendationConfigSchema,
    kmsKeyArn: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
