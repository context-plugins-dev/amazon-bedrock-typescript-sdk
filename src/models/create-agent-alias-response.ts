import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAliasSchema, type AgentAlias } from "./agent-alias.js";

export type CreateAgentAliasResponse = {
  agentAlias: AgentAlias;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAgentAliasResponseSchema: Schema<CreateAgentAliasResponse> =
  s.object<CreateAgentAliasResponse>(
    {
      agentAlias: agentAliasSchema,
    },
    { additionalProperties: s.json() },
  );
