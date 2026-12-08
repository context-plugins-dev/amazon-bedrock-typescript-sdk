import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the policy deletion operation. This provides information about any issues that
 * occurred during the deletion process.
 */
export const StatusDeletePolicyResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeletePolicyResponse =
  | (typeof StatusDeletePolicyResponse)[keyof typeof StatusDeletePolicyResponse]
  | (string & {});

export const statusDeletePolicyResponseSchema: EnumSchema<StatusDeletePolicyResponse> =
  s.enumOf<StatusDeletePolicyResponse>(StatusDeletePolicyResponse);
