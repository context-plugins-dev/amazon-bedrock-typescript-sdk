import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recommendation deletion operation. */
export const StatusAmazonBedrockRecommendationsApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockRecommendationsApi =
  | (typeof StatusAmazonBedrockRecommendationsApi)[keyof typeof StatusAmazonBedrockRecommendationsApi]
  | (string & {});

export const statusAmazonBedrockRecommendationsApiSchema: EnumSchema<StatusAmazonBedrockRecommendationsApi> =
  s.enumOf<StatusAmazonBedrockRecommendationsApi>(StatusAmazonBedrockRecommendationsApi);
