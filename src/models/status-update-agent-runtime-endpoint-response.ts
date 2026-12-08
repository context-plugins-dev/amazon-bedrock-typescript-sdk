import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated AgentCore Runtime endpoint. */
export const StatusUpdateAgentRuntimeEndpointResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdateAgentRuntimeEndpointResponse =
  | (typeof StatusUpdateAgentRuntimeEndpointResponse)[keyof typeof StatusUpdateAgentRuntimeEndpointResponse]
  | (string & {});

export const statusUpdateAgentRuntimeEndpointResponseSchema: EnumSchema<StatusUpdateAgentRuntimeEndpointResponse> =
  s.enumOf<StatusUpdateAgentRuntimeEndpointResponse>(StatusUpdateAgentRuntimeEndpointResponse);
