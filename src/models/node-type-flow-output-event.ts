import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the node that the output is from. */
export const NodeTypeFlowOutputEvent = {
  FlowInputNode: "FlowInputNode",
  FlowOutputNode: "FlowOutputNode",
  LambdaFunctionNode: "LambdaFunctionNode",
  KnowledgeBaseNode: "KnowledgeBaseNode",
  PromptNode: "PromptNode",
  ConditionNode: "ConditionNode",
  LexNode: "LexNode",
} as const;
export type NodeTypeFlowOutputEvent =
  | (typeof NodeTypeFlowOutputEvent)[keyof typeof NodeTypeFlowOutputEvent]
  | (string & {});

export const nodeTypeFlowOutputEventSchema: EnumSchema<NodeTypeFlowOutputEvent> =
  s.enumOf<NodeTypeFlowOutputEvent>(NodeTypeFlowOutputEvent);
