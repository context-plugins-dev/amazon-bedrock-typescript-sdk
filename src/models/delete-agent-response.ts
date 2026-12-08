import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusVariantBhalsfSchema,
  type AgentStatusVariantBhalsf,
} from "./agent-status-variant-bhalsf.js";

export type DeleteAgentResponse = {
  /** The unique identifier of the agent that was deleted. */
  agentId: string;
  /** The status of the agent. */
  agentStatus: AgentStatusVariantBhalsf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAgentResponseSchema: Schema<DeleteAgentResponse> = s.object<DeleteAgentResponse>(
  {
    agentId: s.string(),
    agentStatus: agentStatusVariantBhalsfSchema,
  },
  { additionalProperties: s.json() },
);
