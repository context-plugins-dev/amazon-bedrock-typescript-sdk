import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteAgentRuntimeEndpointResponseSchema,
  type StatusDeleteAgentRuntimeEndpointResponse,
} from "./status-delete-agent-runtime-endpoint-response.js";

export type DeleteAgentRuntimeEndpointResponse = {
  /** The current status of the AgentCore Runtime endpoint deletion. */
  status: StatusDeleteAgentRuntimeEndpointResponse;
  /** The unique identifier of the AgentCore Runtime. */
  agentRuntimeId?: string;
  /** The name of the AgentCore Runtime endpoint. */
  endpointName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAgentRuntimeEndpointResponseSchema: Schema<DeleteAgentRuntimeEndpointResponse> =
  s.object<DeleteAgentRuntimeEndpointResponse>(
    {
      status: statusDeleteAgentRuntimeEndpointResponseSchema,
      agentRuntimeId: s.optional(s.string()),
      endpointName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
