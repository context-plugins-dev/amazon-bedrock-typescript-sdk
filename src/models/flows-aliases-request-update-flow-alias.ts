import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowAliasConcurrencyConfigurationSchema,
  type FlowAliasConcurrencyConfiguration,
} from "./flow-alias-concurrency-configuration.js";
import {
  flowAliasRoutingConfigurationListItemSchema,
  type FlowAliasRoutingConfigurationListItem,
} from "./flow-alias-routing-configuration-list-item.js";

export type FlowsAliasesRequestUpdateFlowAlias = {
  /** The name of the alias. */
  name: string;
  /** A description for the alias. */
  description?: string;
  /** Contains information about the version to which to map the alias. */
  routingConfiguration: FlowAliasRoutingConfigurationListItem[];
  concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsAliasesRequestUpdateFlowAliasSchema: Schema<FlowsAliasesRequestUpdateFlowAlias> =
  s.object<FlowsAliasesRequestUpdateFlowAlias>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      routingConfiguration: s.array(s.lazy(() => flowAliasRoutingConfigurationListItemSchema)),
      concurrencyConfiguration: s.optional(s.lazy(() => flowAliasConcurrencyConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
