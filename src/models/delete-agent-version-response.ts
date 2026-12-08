import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusDeleteAgentVersionResponseSchema,
  type AgentStatusDeleteAgentVersionResponse,
} from "./agent-status-delete-agent-version-response.js";

export type DeleteAgentVersionResponse = {
  /** The unique identifier of the agent that the version belongs to. */
  agentId: string;
  /** The version that was deleted. */
  agentVersion: string;
  /** The status of the agent version. */
  agentStatus: AgentStatusDeleteAgentVersionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAgentVersionResponseSchema: Schema<DeleteAgentVersionResponse> =
  s.object<DeleteAgentVersionResponse>(
    {
      agentId: s.string(),
      agentVersion: s.string(),
      agentStatus: agentStatusDeleteAgentVersionResponseSchema,
    },
    { additionalProperties: s.json() },
  );
