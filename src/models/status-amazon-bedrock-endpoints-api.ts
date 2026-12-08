import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the endpoint. */
export const StatusAmazonBedrockEndpointsApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockEndpointsApi =
  | (typeof StatusAmazonBedrockEndpointsApi)[keyof typeof StatusAmazonBedrockEndpointsApi]
  | (string & {});

export const statusAmazonBedrockEndpointsApiSchema: EnumSchema<StatusAmazonBedrockEndpointsApi> =
  s.enumOf<StatusAmazonBedrockEndpointsApi>(StatusAmazonBedrockEndpointsApi);
