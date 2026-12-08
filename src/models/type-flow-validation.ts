import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of validation issue encountered in the flow. */
export const TypeFlowValidation = {
  CyclicConnection: "CyclicConnection",
  DuplicateConnections: "DuplicateConnections",
  DuplicateConditionExpression: "DuplicateConditionExpression",
  UnreachableNode: "UnreachableNode",
  UnknownConnectionSource: "UnknownConnectionSource",
  UnknownConnectionSourceOutput: "UnknownConnectionSourceOutput",
  UnknownConnectionTarget: "UnknownConnectionTarget",
  UnknownConnectionTargetInput: "UnknownConnectionTargetInput",
  UnknownConnectionCondition: "UnknownConnectionCondition",
  MalformedConditionExpression: "MalformedConditionExpression",
  MalformedNodeInputExpression: "MalformedNodeInputExpression",
  MismatchedNodeInputType: "MismatchedNodeInputType",
  MismatchedNodeOutputType: "MismatchedNodeOutputType",
  IncompatibleConnectionDataType: "IncompatibleConnectionDataType",
  MissingConnectionConfiguration: "MissingConnectionConfiguration",
  MissingDefaultCondition: "MissingDefaultCondition",
  MissingEndingNodes: "MissingEndingNodes",
  MissingNodeConfiguration: "MissingNodeConfiguration",
  MissingNodeInput: "MissingNodeInput",
  MissingNodeOutput: "MissingNodeOutput",
  MissingStartingNodes: "MissingStartingNodes",
  MultipleNodeInputConnections: "MultipleNodeInputConnections",
  UnfulfilledNodeInput: "UnfulfilledNodeInput",
  UnsatisfiedConnectionConditions: "UnsatisfiedConnectionConditions",
  Unspecified: "Unspecified",
  UnknownNodeInput: "UnknownNodeInput",
  UnknownNodeOutput: "UnknownNodeOutput",
  MissingLoopInputNode: "MissingLoopInputNode",
  MissingLoopControllerNode: "MissingLoopControllerNode",
  MultipleLoopInputNodes: "MultipleLoopInputNodes",
  MultipleLoopControllerNodes: "MultipleLoopControllerNodes",
  LoopIncompatibleNodeType: "LoopIncompatibleNodeType",
  InvalidLoopBoundary: "InvalidLoopBoundary",
} as const;
export type TypeFlowValidation = (typeof TypeFlowValidation)[keyof typeof TypeFlowValidation] | (string & {});

export const typeFlowValidationSchema: EnumSchema<TypeFlowValidation> =
  s.enumOf<TypeFlowValidation>(TypeFlowValidation);
