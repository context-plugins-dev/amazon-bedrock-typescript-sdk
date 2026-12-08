import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAgentCardResponse = {
  /** The ID of the session associated with the AgentCore Runtime agent. */
  runtimeSessionId?: string;
  /**
   * An agent card document that contains metadata and capabilities for an AgentCore Runtime agent.
   */
  agentCard: Record<string, unknown>;
  /** The status code of the request. */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentCardResponseSchema: Schema<GetAgentCardResponse> = s.object<GetAgentCardResponse>(
  {
    runtimeSessionId: s.optional(s.string()),
    agentCard: s.record(s.string(), s.unknown()),
    statusCode: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
