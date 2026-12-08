import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the capacity provider. For possible values, see CapacityProviderStatus. */
export const StatusAmazonBedrockCapacityProvidersApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockCapacityProvidersApi =
  | (typeof StatusAmazonBedrockCapacityProvidersApi)[keyof typeof StatusAmazonBedrockCapacityProvidersApi]
  | (string & {});

export const statusAmazonBedrockCapacityProvidersApiSchema: EnumSchema<StatusAmazonBedrockCapacityProvidersApi> =
  s.enumOf<StatusAmazonBedrockCapacityProvidersApi>(StatusAmazonBedrockCapacityProvidersApi);
