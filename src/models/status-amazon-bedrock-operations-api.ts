import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the agent runtime version. */
export const StatusAmazonBedrockOperationsApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockOperationsApi =
  | (typeof StatusAmazonBedrockOperationsApi)[keyof typeof StatusAmazonBedrockOperationsApi]
  | (string & {});

export const statusAmazonBedrockOperationsApiSchema: EnumSchema<StatusAmazonBedrockOperationsApi> =
  s.enumOf<StatusAmazonBedrockOperationsApi>(StatusAmazonBedrockOperationsApi);
