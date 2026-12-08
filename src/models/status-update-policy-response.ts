import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated policy. */
export const StatusUpdatePolicyResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdatePolicyResponse =
  | (typeof StatusUpdatePolicyResponse)[keyof typeof StatusUpdatePolicyResponse]
  | (string & {});

export const statusUpdatePolicyResponseSchema: EnumSchema<StatusUpdatePolicyResponse> =
  s.enumOf<StatusUpdatePolicyResponse>(StatusUpdatePolicyResponse);
