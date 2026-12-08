import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeFlowAliasConcurrencyConfigurationSchema,
  type TypeFlowAliasConcurrencyConfiguration,
} from "./type-flow-alias-concurrency-configuration.js";

export type FlowAliasConcurrencyConfiguration = {
  /**
   * The type of concurrency to use for parallel node execution. Specify one of the following
   * options: Automatic - Amazon Bedrock determines which nodes can be executed in parallel based on
   * the flow definition and its dependencies. Manual - You specify which nodes can be executed in
   * parallel.
   */
  type: TypeFlowAliasConcurrencyConfiguration;
  /** The maximum number of nodes that can be executed concurrently in the flow. */
  maxConcurrency?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowAliasConcurrencyConfigurationSchema: Schema<FlowAliasConcurrencyConfiguration> =
  s.object<FlowAliasConcurrencyConfiguration>(
    {
      type: typeFlowAliasConcurrencyConfigurationSchema,
      maxConcurrency: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
