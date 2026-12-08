import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the agent runtime endpoint. */
export const StatusAmazonBedrockRuntimeEndpointsApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockRuntimeEndpointsApi =
  | (typeof StatusAmazonBedrockRuntimeEndpointsApi)[keyof typeof StatusAmazonBedrockRuntimeEndpointsApi]
  | (string & {});

export const statusAmazonBedrockRuntimeEndpointsApiSchema: EnumSchema<StatusAmazonBedrockRuntimeEndpointsApi> =
  s.enumOf<StatusAmazonBedrockRuntimeEndpointsApi>(StatusAmazonBedrockRuntimeEndpointsApi);
