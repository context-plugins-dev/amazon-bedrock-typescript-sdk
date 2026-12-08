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

export type FlowsAliasesRequest = {
  /** A name for the alias. */
  name: string;
  /** A description for the alias. */
  description?: string;
  /** Contains information about the version to which to map the alias. */
  routingConfiguration: FlowAliasRoutingConfigurationListItem[];
  concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Any tags that you want to attach to the alias of the flow. For more information, see Tagging
   * resources in Amazon Bedrock.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsAliasesRequestSchema: Schema<FlowsAliasesRequest> = s.object<FlowsAliasesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    routingConfiguration: s.array(s.lazy(() => flowAliasRoutingConfigurationListItemSchema)),
    concurrencyConfiguration: s.optional(s.lazy(() => flowAliasConcurrencyConfigurationSchema)),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
