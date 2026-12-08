import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the AgentCore Runtime deletion. */
export const StatusDeleteAgentRuntimeResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeleteAgentRuntimeResponse =
  | (typeof StatusDeleteAgentRuntimeResponse)[keyof typeof StatusDeleteAgentRuntimeResponse]
  | (string & {});

export const statusDeleteAgentRuntimeResponseSchema: EnumSchema<StatusDeleteAgentRuntimeResponse> =
  s.enumOf<StatusDeleteAgentRuntimeResponse>(StatusDeleteAgentRuntimeResponse);
