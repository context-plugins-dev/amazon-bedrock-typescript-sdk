import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAliasRoutingConfigurationListItemSchema,
  type AgentAliasRoutingConfigurationListItem,
} from "./agent-alias-routing-configuration-list-item.js";

export type AgentsAgentaliasesRequest = {
  /** The name of the alias. */
  agentAliasName: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A description of the alias of the agent. */
  description?: string;
  /** Contains details about the routing configuration of the alias. */
  routingConfiguration?: AgentAliasRoutingConfigurationListItem[];
  /** Any tags that you want to attach to the alias of the agent. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentaliasesRequestSchema: Schema<AgentsAgentaliasesRequest> =
  s.object<AgentsAgentaliasesRequest>(
    {
      agentAliasName: s.string(),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      routingConfiguration: s.optional(s.array(s.lazy(() => agentAliasRoutingConfigurationListItemSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
