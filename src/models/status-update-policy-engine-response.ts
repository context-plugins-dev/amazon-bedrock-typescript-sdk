import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated policy engine. */
export const StatusUpdatePolicyEngineResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdatePolicyEngineResponse =
  | (typeof StatusUpdatePolicyEngineResponse)[keyof typeof StatusUpdatePolicyEngineResponse]
  | (string & {});

export const statusUpdatePolicyEngineResponseSchema: EnumSchema<StatusUpdatePolicyEngineResponse> =
  s.enumOf<StatusUpdatePolicyEngineResponse>(StatusUpdatePolicyEngineResponse);
