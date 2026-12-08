import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentAliasRoutingConfigurationListItem = {
  /** The version of the agent with which the alias is associated. */
  agentVersion?: string;
  /** Information on the Provisioned Throughput assigned to an agent alias. */
  provisionedThroughput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAliasRoutingConfigurationListItemSchema: Schema<AgentAliasRoutingConfigurationListItem> =
  s.object<AgentAliasRoutingConfigurationListItem>(
    {
      agentVersion: s.optional(s.string()),
      provisionedThroughput: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
