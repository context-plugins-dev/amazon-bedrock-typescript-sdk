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

export type CreateFlowAliasResponse = {
  /** The name of the alias. */
  name: string;
  /** The description of the alias. */
  description?: string;
  /** Contains information about the version that the alias is mapped to. */
  routingConfiguration: FlowAliasRoutingConfigurationListItem[];
  concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  /** The unique identifier of the flow that the alias belongs to. */
  flowId: string;
  /** The unique identifier of the alias. */
  id: string;
  /** The Amazon Resource Name (ARN) of the alias. */
  arn: string;
  /** The time at which the alias was created. */
  createdAt: Date;
  /** The time at which the alias of the flow was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlowAliasResponseSchema: Schema<CreateFlowAliasResponse> =
  s.object<CreateFlowAliasResponse>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      routingConfiguration: s.array(s.lazy(() => flowAliasRoutingConfigurationListItemSchema)),
      concurrencyConfiguration: s.optional(s.lazy(() => flowAliasConcurrencyConfigurationSchema)),
      flowId: s.string(),
      id: s.string(),
      arn: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
