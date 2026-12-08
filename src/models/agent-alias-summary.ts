import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAliasRoutingConfigurationListItemSchema,
  type AgentAliasRoutingConfigurationListItem,
} from "./agent-alias-routing-configuration-list-item.js";
import {
  agentAliasStatusVariantZxoumcSchema,
  type AgentAliasStatusVariantZxoumc,
} from "./agent-alias-status-variant-zxoumc.js";
import { aliasInvocationStateSchema, type AliasInvocationState } from "./alias-invocation-state.js";

export type AgentAliasSummary = {
  /** Contains details about */
  agentAliasId: string;
  /** The name of the alias. */
  agentAliasName: string;
  /** The description of the alias. */
  description?: string;
  /** Contains details about the version of the agent with which the alias is associated. */
  routingConfiguration?: AgentAliasRoutingConfigurationListItem[];
  /** The status of the alias. */
  agentAliasStatus: AgentAliasStatusVariantZxoumc;
  /** The time at which the alias of the agent was created. */
  createdAt: Date;
  /** The time at which the alias was last updated. */
  updatedAt: Date;
  /**
   * The invocation state for the agent alias. If the agent alias is running, the value is
   * ACCEPT_INVOCATIONS. If the agent alias is paused, the value is REJECT_INVOCATIONS. Use the
   * UpdateAgentAlias operation to change the invocation state.
   */
  aliasInvocationState?: AliasInvocationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAliasSummarySchema: Schema<AgentAliasSummary> = s.object<AgentAliasSummary>(
  {
    agentAliasId: s.string(),
    agentAliasName: s.string(),
    description: s.optional(s.string()),
    routingConfiguration: s.optional(s.array(s.lazy(() => agentAliasRoutingConfigurationListItemSchema))),
    agentAliasStatus: agentAliasStatusVariantZxoumcSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    aliasInvocationState: s.optional(s.lazy(() => aliasInvocationStateSchema)),
  },
  { additionalProperties: s.json() },
);
