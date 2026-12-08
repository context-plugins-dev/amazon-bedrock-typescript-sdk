import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Always CREATING immediately after this call. Poll GetDataset until status transitions to ACTIVE
 * or CREATE_FAILED.
 */
export const StatusAmazonBedrockDatasetsApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockDatasetsApi =
  | (typeof StatusAmazonBedrockDatasetsApi)[keyof typeof StatusAmazonBedrockDatasetsApi]
  | (string & {});

export const statusAmazonBedrockDatasetsApiSchema: EnumSchema<StatusAmazonBedrockDatasetsApi> =
  s.enumOf<StatusAmazonBedrockDatasetsApi>(StatusAmazonBedrockDatasetsApi);
