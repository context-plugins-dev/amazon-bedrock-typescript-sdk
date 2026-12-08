import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryAmazonBedrockFlowsApiSchema,
  type CategoryAmazonBedrockFlowsApi,
} from "./category-amazon-bedrock-flows-api.js";
import { typeFlowNodeInputSchema, type TypeFlowNodeInput } from "./type-flow-node-input.js";

export type FlowNodeInput = {
  /** Specifies a name for the input that you can reference. */
  name: string;
  /**
   * Specifies the data type of the input. If the input doesn't match this type at runtime, a
   * validation error will be thrown.
   */
  type: TypeFlowNodeInput;
  /**
   * An expression that formats the input for the node. For an explanation of how to create
   * expressions, see Expressions in Prompt flows in Amazon Bedrock.
   */
  expression: string;
  /**
   * Specifies how input data flows between iterations in a DoWhile loop. LoopCondition - Controls
   * whether the loop continues by evaluating condition expressions against the input data. Use this
   * category to define the condition that determines if the loop should continue.
   * ReturnValueToLoopStart - Defines data to pass back to the start of the loop's next iteration.
   * Use this category for variables that you want to update for each loop iteration. ExitLoop -
   * Defines the value that's available once the loop ends. Use this category to expose loop results
   * to nodes outside the loop.
   */
  category?: CategoryAmazonBedrockFlowsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowNodeInputSchema: Schema<FlowNodeInput> = s.object<FlowNodeInput>(
  {
    name: s.string(),
    type: typeFlowNodeInputSchema,
    expression: s.string(),
    category: s.optional(s.lazy(() => categoryAmazonBedrockFlowsApiSchema)),
  },
  { additionalProperties: s.json() },
);
