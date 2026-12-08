import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recommendation. */
export const StatusStartRecommendationResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusStartRecommendationResponse =
  | (typeof StatusStartRecommendationResponse)[keyof typeof StatusStartRecommendationResponse]
  | (string & {});

export const statusStartRecommendationResponseSchema: EnumSchema<StatusStartRecommendationResponse> =
  s.enumOf<StatusStartRecommendationResponse>(StatusStartRecommendationResponse);
