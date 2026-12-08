import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the policy. A status of ACTIVE indicates the policy is ready for use. */
export const StatusAmazonBedrockPoliciesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockPoliciesApi =
  | (typeof StatusAmazonBedrockPoliciesApi)[keyof typeof StatusAmazonBedrockPoliciesApi]
  | (string & {});

export const statusAmazonBedrockPoliciesApiSchema: EnumSchema<StatusAmazonBedrockPoliciesApi> =
  s.enumOf<StatusAmazonBedrockPoliciesApi>(StatusAmazonBedrockPoliciesApi);
