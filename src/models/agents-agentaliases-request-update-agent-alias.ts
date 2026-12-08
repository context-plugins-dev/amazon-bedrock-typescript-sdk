import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAliasRoutingConfigurationListItemSchema,
  type AgentAliasRoutingConfigurationListItem,
} from "./agent-alias-routing-configuration-list-item.js";
import {
  aliasInvocationStateAgentsAgentaliasesRequestSchema,
  type AliasInvocationStateAgentsAgentaliasesRequest,
} from "./alias-invocation-state-agents-agentaliases-request.js";

export type AgentsAgentaliasesRequestUpdateAgentAlias = {
  /** Specifies a new name for the alias. */
  agentAliasName: string;
  /** Specifies a new description for the alias. */
  description?: string;
  /** Contains details about the routing configuration of the alias. */
  routingConfiguration?: AgentAliasRoutingConfigurationListItem[];
  /**
   * The invocation state for the agent alias. To pause the agent alias, set the value to
   * REJECT_INVOCATIONS. To start the agent alias running again, set the value to
   * ACCEPT_INVOCATIONS. Use the GetAgentAlias, or ListAgentAliases, operation to get the invocation
   * state of an agent alias.
   */
  aliasInvocationState?: AliasInvocationStateAgentsAgentaliasesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentaliasesRequestUpdateAgentAliasSchema: Schema<AgentsAgentaliasesRequestUpdateAgentAlias> =
  s.object<AgentsAgentaliasesRequestUpdateAgentAlias>(
    {
      agentAliasName: s.string(),
      description: s.optional(s.string()),
      routingConfiguration: s.optional(s.array(s.lazy(() => agentAliasRoutingConfigurationListItemSchema))),
      aliasInvocationState: s.optional(s.lazy(() => aliasInvocationStateAgentsAgentaliasesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
