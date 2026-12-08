import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentSchema, type Agent } from "./agent.js";

export type UpdateAgentResponse = {
  agent: Agent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentResponseSchema: Schema<UpdateAgentResponse> = s.object<UpdateAgentResponse>(
  {
    agent: agentSchema,
  },
  { additionalProperties: s.json() },
);
