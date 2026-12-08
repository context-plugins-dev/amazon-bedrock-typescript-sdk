import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Always UPDATING immediately after this call. Poll GetDataset until status transitions to ACTIVE
 * or UPDATE_FAILED.
 */
export const StatusCreateDatasetVersionResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusCreateDatasetVersionResponse =
  | (typeof StatusCreateDatasetVersionResponse)[keyof typeof StatusCreateDatasetVersionResponse]
  | (string & {});

export const statusCreateDatasetVersionResponseSchema: EnumSchema<StatusCreateDatasetVersionResponse> =
  s.enumOf<StatusCreateDatasetVersionResponse>(StatusCreateDatasetVersionResponse);
