import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the AgentCore Runtime endpoint deletion. */
export const StatusDeleteAgentRuntimeEndpointResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeleteAgentRuntimeEndpointResponse =
  | (typeof StatusDeleteAgentRuntimeEndpointResponse)[keyof typeof StatusDeleteAgentRuntimeEndpointResponse]
  | (string & {});

export const statusDeleteAgentRuntimeEndpointResponseSchema: EnumSchema<StatusDeleteAgentRuntimeEndpointResponse> =
  s.enumOf<StatusDeleteAgentRuntimeEndpointResponse>(StatusDeleteAgentRuntimeEndpointResponse);
