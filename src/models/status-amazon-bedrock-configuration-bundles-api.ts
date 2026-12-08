import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the configuration bundle deletion operation. */
export const StatusAmazonBedrockConfigurationBundlesApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockConfigurationBundlesApi =
  | (typeof StatusAmazonBedrockConfigurationBundlesApi)[keyof typeof StatusAmazonBedrockConfigurationBundlesApi]
  | (string & {});

export const statusAmazonBedrockConfigurationBundlesApiSchema: EnumSchema<StatusAmazonBedrockConfigurationBundlesApi> =
  s.enumOf<StatusAmazonBedrockConfigurationBundlesApi>(StatusAmazonBedrockConfigurationBundlesApi);
