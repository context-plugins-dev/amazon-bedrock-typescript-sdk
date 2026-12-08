import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the agent runtime. */
export const StatusAmazonBedrockRuntimesApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockRuntimesApi =
  | (typeof StatusAmazonBedrockRuntimesApi)[keyof typeof StatusAmazonBedrockRuntimesApi]
  | (string & {});

export const statusAmazonBedrockRuntimesApiSchema: EnumSchema<StatusAmazonBedrockRuntimesApi> =
  s.enumOf<StatusAmazonBedrockRuntimesApi>(StatusAmazonBedrockRuntimesApi);
