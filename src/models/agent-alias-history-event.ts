import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAliasRoutingConfigurationListItemSchema,
  type AgentAliasRoutingConfigurationListItem,
} from "./agent-alias-routing-configuration-list-item.js";

export type AgentAliasHistoryEvent = {
  /** Contains details about the version of the agent with which the alias is associated. */
  routingConfiguration?: AgentAliasRoutingConfigurationListItem[];
  /**
   * The date that the alias stopped being associated to the version in the routingConfiguration
   * object
   */
  endDate?: Date;
  /**
   * The date that the alias began being associated to the version in the routingConfiguration
   * object.
   */
  startDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAliasHistoryEventSchema: Schema<AgentAliasHistoryEvent> = s.object<AgentAliasHistoryEvent>(
  {
    routingConfiguration: s.optional(s.array(s.lazy(() => agentAliasRoutingConfigurationListItemSchema))),
    endDate: s.optional(s.dateTime()),
    startDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
