import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the dataset after the delete request. */
export const StatusDeleteDatasetResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeleteDatasetResponse =
  | (typeof StatusDeleteDatasetResponse)[keyof typeof StatusDeleteDatasetResponse]
  | (string & {});

export const statusDeleteDatasetResponseSchema: EnumSchema<StatusDeleteDatasetResponse> =
  s.enumOf<StatusDeleteDatasetResponse>(StatusDeleteDatasetResponse);
