import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of node. This value must match the name of the key that you provide in the configuration
 * you provide in the FlowNodeConfiguration field.
 */
export const TypeFlowNode = {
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
export type TypeFlowNode = (typeof TypeFlowNode)[keyof typeof TypeFlowNode] | (string & {});

export const typeFlowNodeSchema: EnumSchema<TypeFlowNode> = s.enumOf<TypeFlowNode>(TypeFlowNode);
