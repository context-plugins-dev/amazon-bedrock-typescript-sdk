import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of concurrency to use for parallel node execution. Specify one of the following options:
 * Automatic - Amazon Bedrock determines which nodes can be executed in parallel based on the flow
 * definition and its dependencies. Manual - You specify which nodes can be executed in parallel.
 */
export const TypeFlowAliasConcurrencyConfiguration = {
  Automatic: "Automatic",
  Manual: "Manual",
} as const;
export type TypeFlowAliasConcurrencyConfiguration =
  | (typeof TypeFlowAliasConcurrencyConfiguration)[keyof typeof TypeFlowAliasConcurrencyConfiguration]
  | (string & {});

export const typeFlowAliasConcurrencyConfigurationSchema: EnumSchema<TypeFlowAliasConcurrencyConfiguration> =
  s.enumOf<TypeFlowAliasConcurrencyConfiguration>(TypeFlowAliasConcurrencyConfiguration);
