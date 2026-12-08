import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowInputSchema, type FlowInput } from "./flow-input.js";
import {
  modelPerformanceConfigurationSchema,
  type ModelPerformanceConfiguration,
} from "./model-performance-configuration.js";

export type FlowsAliasesExecutionsRequest = {
  /**
   * The unique name for the flow execution. If you don't provide one, a system-generated name is
   * used.
   */
  flowExecutionName?: string;
  /**
   * The input data required for the flow execution. This must match the input schema defined in the
   * flow.
   */
  inputs: FlowInput[];
  modelPerformanceConfiguration?: ModelPerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsAliasesExecutionsRequestSchema: Schema<FlowsAliasesExecutionsRequest> =
  s.object<FlowsAliasesExecutionsRequest>(
    {
      flowExecutionName: s.optional(s.string()),
      inputs: s.array(s.lazy(() => flowInputSchema)),
      modelPerformanceConfiguration: s.optional(s.lazy(() => modelPerformanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
