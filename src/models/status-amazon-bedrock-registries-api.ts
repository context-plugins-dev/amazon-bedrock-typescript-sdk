import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the registry, set to DELETING when deletion is initiated. For a list of all
 * possible registry statuses, see the RegistryStatus data type.
 */
export const StatusAmazonBedrockRegistriesApi = {
  Creating: "CREATING",
  Ready: "READY",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockRegistriesApi =
  | (typeof StatusAmazonBedrockRegistriesApi)[keyof typeof StatusAmazonBedrockRegistriesApi]
  | (string & {});

export const statusAmazonBedrockRegistriesApiSchema: EnumSchema<StatusAmazonBedrockRegistriesApi> =
  s.enumOf<StatusAmazonBedrockRegistriesApi>(StatusAmazonBedrockRegistriesApi);
