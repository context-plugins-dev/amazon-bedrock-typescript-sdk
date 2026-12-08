import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the VPC configuration. Immediately after creation this is CREATING. */
export const StatusAmazonBedrockVpcconfigurationsApi = {
  Creating: "CREATING",
  Created: "CREATED",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockVpcconfigurationsApi =
  | (typeof StatusAmazonBedrockVpcconfigurationsApi)[keyof typeof StatusAmazonBedrockVpcconfigurationsApi]
  | (string & {});

export const statusAmazonBedrockVpcconfigurationsApiSchema: EnumSchema<StatusAmazonBedrockVpcconfigurationsApi> =
  s.enumOf<StatusAmazonBedrockVpcconfigurationsApi>(StatusAmazonBedrockVpcconfigurationsApi);
