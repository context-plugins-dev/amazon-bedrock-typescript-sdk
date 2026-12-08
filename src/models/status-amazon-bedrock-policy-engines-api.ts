import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the policy engine. A status of ACTIVE indicates the policy engine is ready
 * for use.
 */
export const StatusAmazonBedrockPolicyEnginesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockPolicyEnginesApi =
  | (typeof StatusAmazonBedrockPolicyEnginesApi)[keyof typeof StatusAmazonBedrockPolicyEnginesApi]
  | (string & {});

export const statusAmazonBedrockPolicyEnginesApiSchema: EnumSchema<StatusAmazonBedrockPolicyEnginesApi> =
  s.enumOf<StatusAmazonBedrockPolicyEnginesApi>(StatusAmazonBedrockPolicyEnginesApi);
