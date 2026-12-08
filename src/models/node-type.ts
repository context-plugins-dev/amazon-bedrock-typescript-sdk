import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the node in the flow that is requesting the input. */
export const NodeType = {
  FlowInputNode: "FlowInputNode",
  FlowOutputNode: "FlowOutputNode",
  LambdaFunctionNode: "LambdaFunctionNode",
  KnowledgeBaseNode: "KnowledgeBaseNode",
  PromptNode: "PromptNode",
  ConditionNode: "ConditionNode",
  LexNode: "LexNode",
} as const;
export type NodeType = (typeof NodeType)[keyof typeof NodeType] | (string & {});

export const nodeTypeSchema: EnumSchema<NodeType> = s.enumOf<NodeType>(NodeType);
