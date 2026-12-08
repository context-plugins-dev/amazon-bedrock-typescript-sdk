import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowInputSchema, type FlowInput } from "./flow-input.js";
import {
  modelPerformanceConfigurationSchema,
  type ModelPerformanceConfiguration,
} from "./model-performance-configuration.js";

export type FlowsAliasesRequestInvokeFlow = {
  /** A list of objects, each containing information about an input into the flow. */
  inputs: FlowInput[];
  /**
   * Specifies whether to return the trace for the flow or not. Traces track inputs and outputs for
   * nodes in the flow. For more information, see Track each step in your prompt flow by viewing its
   * trace in Amazon Bedrock.
   */
  enableTrace?: boolean;
  modelPerformanceConfiguration?: ModelPerformanceConfiguration;
  /**
   * The unique identifier for the current flow execution. If you don't provide a value, Amazon
   * Bedrock creates the identifier for you.
   */
  executionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsAliasesRequestInvokeFlowSchema: Schema<FlowsAliasesRequestInvokeFlow> =
  s.object<FlowsAliasesRequestInvokeFlow>(
    {
      inputs: s.array(s.lazy(() => flowInputSchema)),
      enableTrace: s.optional(s.boolean()),
      modelPerformanceConfiguration: s.optional(s.lazy(() => modelPerformanceConfigurationSchema)),
      executionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
