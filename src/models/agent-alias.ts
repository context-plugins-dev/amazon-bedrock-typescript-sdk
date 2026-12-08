import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAliasHistoryEventSchema, type AgentAliasHistoryEvent } from "./agent-alias-history-event.js";
import {
  agentAliasRoutingConfigurationListItemSchema,
  type AgentAliasRoutingConfigurationListItem,
} from "./agent-alias-routing-configuration-list-item.js";
import { agentAliasStatusSchema, type AgentAliasStatus } from "./agent-alias-status.js";
import { aliasInvocationStateSchema, type AliasInvocationState } from "./alias-invocation-state.js";

export type AgentAlias = {
  /** The unique identifier of the agent. */
  agentId: string;
  /** The unique identifier of the alias of the agent. */
  agentAliasId: string;
  /** The name of the alias of the agent. */
  agentAliasName: string;
  /** The Amazon Resource Name (ARN) of the alias of the agent. */
  agentAliasArn: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The description of the alias of the agent. */
  description?: string;
  /** Contains details about the routing configuration of the alias. */
  routingConfiguration: AgentAliasRoutingConfigurationListItem[];
  /** The time at which the alias of the agent was created. */
  createdAt: Date;
  /** The time at which the alias was last updated. */
  updatedAt: Date;
  /** Contains details about the history of the alias. */
  agentAliasHistoryEvents?: AgentAliasHistoryEvent[];
  /**
   * The status of the alias of the agent and whether it is ready for use. The following statuses
   * are possible: CREATING – The agent alias is being created. PREPARED – The agent alias is
   * finished being created or updated and is ready to be invoked. FAILED – The agent alias API
   * operation failed. UPDATING – The agent alias is being updated. DELETING – The agent alias is
   * being deleted. DISSOCIATED - The agent alias has no version associated with it.
   */
  agentAliasStatus: AgentAliasStatus;
  /** Information on the failure of Provisioned Throughput assigned to an agent alias. */
  failureReasons?: string[];
  /**
   * The invocation state for the agent alias. If the agent alias is running, the value is
   * ACCEPT_INVOCATIONS. If the agent alias is paused, the value is REJECT_INVOCATIONS. Use the
   * UpdateAgentAlias operation to change the invocation state.
   */
  aliasInvocationState?: AliasInvocationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAliasSchema: Schema<AgentAlias> = s.object<AgentAlias>(
  {
    agentId: s.string(),
    agentAliasId: s.string(),
    agentAliasName: s.string(),
    agentAliasArn: s.string(),
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    routingConfiguration: s.array(s.lazy(() => agentAliasRoutingConfigurationListItemSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    agentAliasHistoryEvents: s.optional(s.array(s.lazy(() => agentAliasHistoryEventSchema))),
    agentAliasStatus: agentAliasStatusSchema,
    failureReasons: s.optional(s.array(s.string())),
    aliasInvocationState: s.optional(s.lazy(() => aliasInvocationStateSchema)),
  },
  { additionalProperties: s.json() },
);
