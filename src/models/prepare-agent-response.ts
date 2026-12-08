import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusPrepareAgentResponseSchema,
  type AgentStatusPrepareAgentResponse,
} from "./agent-status-prepare-agent-response.js";

export type PrepareAgentResponse = {
  /** The unique identifier of the agent for which the DRAFT version was created. */
  agentId: string;
  /** The status of the DRAFT version and whether it is ready for use. */
  agentStatus: AgentStatusPrepareAgentResponse;
  /** The version of the agent. */
  agentVersion: string;
  /** The time at which the DRAFT version of the agent was last prepared. */
  preparedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prepareAgentResponseSchema: Schema<PrepareAgentResponse> = s.object<PrepareAgentResponse>(
  {
    agentId: s.string(),
    agentStatus: agentStatusPrepareAgentResponseSchema,
    agentVersion: s.string(),
    preparedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
