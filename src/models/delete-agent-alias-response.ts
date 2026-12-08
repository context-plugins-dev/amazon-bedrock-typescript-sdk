import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAliasStatusVariantZxoumcSchema,
  type AgentAliasStatusVariantZxoumc,
} from "./agent-alias-status-variant-zxoumc.js";

export type DeleteAgentAliasResponse = {
  /** The unique identifier of the agent that the alias belongs to. */
  agentId: string;
  /** The unique identifier of the alias that was deleted. */
  agentAliasId: string;
  /** The status of the alias. */
  agentAliasStatus: AgentAliasStatusVariantZxoumc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAgentAliasResponseSchema: Schema<DeleteAgentAliasResponse> =
  s.object<DeleteAgentAliasResponse>(
    {
      agentId: s.string(),
      agentAliasId: s.string(),
      agentAliasStatus: agentAliasStatusVariantZxoumcSchema,
    },
    { additionalProperties: s.json() },
  );
