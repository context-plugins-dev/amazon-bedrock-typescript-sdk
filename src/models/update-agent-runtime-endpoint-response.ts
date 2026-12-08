import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateAgentRuntimeEndpointResponseSchema,
  type StatusUpdateAgentRuntimeEndpointResponse,
} from "./status-update-agent-runtime-endpoint-response.js";

export type UpdateAgentRuntimeEndpointResponse = {
  /** The currently deployed version of the AgentCore Runtime on the endpoint. */
  liveVersion?: string;
  /** The target version of the AgentCore Runtime for the endpoint. */
  targetVersion?: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime endpoint. */
  agentRuntimeEndpointArn: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The current status of the updated AgentCore Runtime endpoint. */
  status: StatusUpdateAgentRuntimeEndpointResponse;
  /** The timestamp when the AgentCore Runtime endpoint was created. */
  createdAt: Date;
  /** The timestamp when the AgentCore Runtime endpoint was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentRuntimeEndpointResponseSchema: Schema<UpdateAgentRuntimeEndpointResponse> =
  s.object<UpdateAgentRuntimeEndpointResponse>(
    {
      liveVersion: s.optional(s.string()),
      targetVersion: s.optional(s.string()),
      agentRuntimeEndpointArn: s.string(),
      agentRuntimeArn: s.string(),
      status: statusUpdateAgentRuntimeEndpointResponseSchema,
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
