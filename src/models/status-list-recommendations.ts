import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListRecommendations = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusListRecommendations =
  | (typeof StatusListRecommendations)[keyof typeof StatusListRecommendations]
  | (string & {});

export const statusListRecommendationsSchema: EnumSchema<StatusListRecommendations> =
  s.enumOf<StatusListRecommendations>(StatusListRecommendations);
