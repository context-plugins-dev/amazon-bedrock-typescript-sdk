import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of node. This value must match the name of the key that you provide in the configuration
 * you provide in the FlowNodeConfiguration field.
 */
export const TypeAmazonBedrockFlowsApi = {
  Input: "Input",
  Output: "Output",
  KnowledgeBase: "KnowledgeBase",
  Condition: "Condition",
  Lex: "Lex",
  Prompt: "Prompt",
  LambdaFunction: "LambdaFunction",
  Storage: "Storage",
  Agent: "Agent",
  Retrieval: "Retrieval",
  Iterator: "Iterator",
  Collector: "Collector",
  InlineCode: "InlineCode",
  Loop: "Loop",
  LoopInput: "LoopInput",
  LoopController: "LoopController",
} as const;
export type TypeAmazonBedrockFlowsApi =
  | (typeof TypeAmazonBedrockFlowsApi)[keyof typeof TypeAmazonBedrockFlowsApi]
  | (string & {});

export const typeAmazonBedrockFlowsApiSchema: EnumSchema<TypeAmazonBedrockFlowsApi> =
  s.enumOf<TypeAmazonBedrockFlowsApi>(TypeAmazonBedrockFlowsApi);
