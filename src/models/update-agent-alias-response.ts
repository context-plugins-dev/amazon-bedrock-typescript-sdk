import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAliasSchema, type AgentAlias } from "./agent-alias.js";

export type UpdateAgentAliasResponse = {
  agentAlias: AgentAlias;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentAliasResponseSchema: Schema<UpdateAgentAliasResponse> =
  s.object<UpdateAgentAliasResponse>(
    {
      agentAlias: agentAliasSchema,
    },
    { additionalProperties: s.json() },
  );
