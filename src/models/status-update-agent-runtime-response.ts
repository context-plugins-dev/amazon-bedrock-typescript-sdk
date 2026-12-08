import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated AgentCore Runtime. */
export const StatusUpdateAgentRuntimeResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdateAgentRuntimeResponse =
  | (typeof StatusUpdateAgentRuntimeResponse)[keyof typeof StatusUpdateAgentRuntimeResponse]
  | (string & {});

export const statusUpdateAgentRuntimeResponseSchema: EnumSchema<StatusUpdateAgentRuntimeResponse> =
  s.enumOf<StatusUpdateAgentRuntimeResponse>(StatusUpdateAgentRuntimeResponse);
