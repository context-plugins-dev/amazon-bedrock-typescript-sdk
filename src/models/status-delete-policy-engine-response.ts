import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the policy engine deletion operation. This provides status about any issues that
 * occurred during the deletion process.
 */
export const StatusDeletePolicyEngineResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeletePolicyEngineResponse =
  | (typeof StatusDeletePolicyEngineResponse)[keyof typeof StatusDeletePolicyEngineResponse]
  | (string & {});

export const statusDeletePolicyEngineResponseSchema: EnumSchema<StatusDeletePolicyEngineResponse> =
  s.enumOf<StatusDeletePolicyEngineResponse>(StatusDeletePolicyEngineResponse);
