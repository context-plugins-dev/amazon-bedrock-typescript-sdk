import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cyclicConnectionFlowValidationDetailsSchema,
  type CyclicConnectionFlowValidationDetails,
} from "./cyclic-connection-flow-validation-details.js";
import {
  duplicateConditionExpressionFlowValidationDetailsSchema,
  type DuplicateConditionExpressionFlowValidationDetails,
} from "./duplicate-condition-expression-flow-validation-details.js";
import {
  duplicateConnectionsFlowValidationDetailsSchema,
  type DuplicateConnectionsFlowValidationDetails,
} from "./duplicate-connections-flow-validation-details.js";
import {
  incompatibleConnectionDataTypeFlowValidationDetailsSchema,
  type IncompatibleConnectionDataTypeFlowValidationDetails,
} from "./incompatible-connection-data-type-flow-validation-details.js";
import {
  invalidLoopBoundaryFlowValidationDetailsSchema,
  type InvalidLoopBoundaryFlowValidationDetails,
} from "./invalid-loop-boundary-flow-validation-details.js";
import {
  loopIncompatibleNodeTypeFlowValidationDetailsSchema,
  type LoopIncompatibleNodeTypeFlowValidationDetails,
} from "./loop-incompatible-node-type-flow-validation-details.js";
import {
  malformedConditionExpressionFlowValidationDetailsSchema,
  type MalformedConditionExpressionFlowValidationDetails,
} from "./malformed-condition-expression-flow-validation-details.js";
import {
  malformedNodeInputExpressionFlowValidationDetailsSchema,
  type MalformedNodeInputExpressionFlowValidationDetails,
} from "./malformed-node-input-expression-flow-validation-details.js";
import {
  mismatchedNodeInputTypeFlowValidationDetailsSchema,
  type MismatchedNodeInputTypeFlowValidationDetails,
} from "./mismatched-node-input-type-flow-validation-details.js";
import {
  mismatchedNodeOutputTypeFlowValidationDetailsSchema,
  type MismatchedNodeOutputTypeFlowValidationDetails,
} from "./mismatched-node-output-type-flow-validation-details.js";
import {
  missingConnectionConfigurationFlowValidationDetailsSchema,
  type MissingConnectionConfigurationFlowValidationDetails,
} from "./missing-connection-configuration-flow-validation-details.js";
import {
  missingDefaultConditionFlowValidationDetailsSchema,
  type MissingDefaultConditionFlowValidationDetails,
} from "./missing-default-condition-flow-validation-details.js";
import {
  missingLoopControllerNodeFlowValidationDetailsSchema,
  type MissingLoopControllerNodeFlowValidationDetails,
} from "./missing-loop-controller-node-flow-validation-details.js";
import {
  missingLoopInputNodeFlowValidationDetailsSchema,
  type MissingLoopInputNodeFlowValidationDetails,
} from "./missing-loop-input-node-flow-validation-details.js";
import {
  missingNodeConfigurationFlowValidationDetailsSchema,
  type MissingNodeConfigurationFlowValidationDetails,
} from "./missing-node-configuration-flow-validation-details.js";
import {
  missingNodeInputFlowValidationDetailsSchema,
  type MissingNodeInputFlowValidationDetails,
} from "./missing-node-input-flow-validation-details.js";
import {
  missingNodeOutputFlowValidationDetailsSchema,
  type MissingNodeOutputFlowValidationDetails,
} from "./missing-node-output-flow-validation-details.js";
import {
  multipleLoopControllerNodesFlowValidationDetailsSchema,
  type MultipleLoopControllerNodesFlowValidationDetails,
} from "./multiple-loop-controller-nodes-flow-validation-details.js";
import {
  multipleLoopInputNodesFlowValidationDetailsSchema,
  type MultipleLoopInputNodesFlowValidationDetails,
} from "./multiple-loop-input-nodes-flow-validation-details.js";
import {
  multipleNodeInputConnectionsFlowValidationDetailsSchema,
  type MultipleNodeInputConnectionsFlowValidationDetails,
} from "./multiple-node-input-connections-flow-validation-details.js";
import {
  unfulfilledNodeInputFlowValidationDetailsSchema,
  type UnfulfilledNodeInputFlowValidationDetails,
} from "./unfulfilled-node-input-flow-validation-details.js";
import {
  unknownConnectionConditionFlowValidationDetailsSchema,
  type UnknownConnectionConditionFlowValidationDetails,
} from "./unknown-connection-condition-flow-validation-details.js";
import {
  unknownConnectionSourceFlowValidationDetailsSchema,
  type UnknownConnectionSourceFlowValidationDetails,
} from "./unknown-connection-source-flow-validation-details.js";
import {
  unknownConnectionSourceOutputFlowValidationDetailsSchema,
  type UnknownConnectionSourceOutputFlowValidationDetails,
} from "./unknown-connection-source-output-flow-validation-details.js";
import {
  unknownConnectionTargetFlowValidationDetailsSchema,
  type UnknownConnectionTargetFlowValidationDetails,
} from "./unknown-connection-target-flow-validation-details.js";
import {
  unknownConnectionTargetInputFlowValidationDetailsSchema,
  type UnknownConnectionTargetInputFlowValidationDetails,
} from "./unknown-connection-target-input-flow-validation-details.js";
import {
  unknownNodeInputFlowValidationDetailsSchema,
  type UnknownNodeInputFlowValidationDetails,
} from "./unknown-node-input-flow-validation-details.js";
import {
  unknownNodeOutputFlowValidationDetailsSchema,
  type UnknownNodeOutputFlowValidationDetails,
} from "./unknown-node-output-flow-validation-details.js";
import {
  unreachableNodeFlowValidationDetailsSchema,
  type UnreachableNodeFlowValidationDetails,
} from "./unreachable-node-flow-validation-details.js";
import {
  unsatisfiedConnectionConditionsFlowValidationDetailsSchema,
  type UnsatisfiedConnectionConditionsFlowValidationDetails,
} from "./unsatisfied-connection-conditions-flow-validation-details.js";

/** Exactly one member is set. */
export type FlowValidationDetails = {
  cyclicConnection?: CyclicConnectionFlowValidationDetails;
  duplicateConnections?: DuplicateConnectionsFlowValidationDetails;
  duplicateConditionExpression?: DuplicateConditionExpressionFlowValidationDetails;
  unreachableNode?: UnreachableNodeFlowValidationDetails;
  unknownConnectionSource?: UnknownConnectionSourceFlowValidationDetails;
  unknownConnectionSourceOutput?: UnknownConnectionSourceOutputFlowValidationDetails;
  unknownConnectionTarget?: UnknownConnectionTargetFlowValidationDetails;
  unknownConnectionTargetInput?: UnknownConnectionTargetInputFlowValidationDetails;
  unknownConnectionCondition?: UnknownConnectionConditionFlowValidationDetails;
  malformedConditionExpression?: MalformedConditionExpressionFlowValidationDetails;
  malformedNodeInputExpression?: MalformedNodeInputExpressionFlowValidationDetails;
  mismatchedNodeInputType?: MismatchedNodeInputTypeFlowValidationDetails;
  mismatchedNodeOutputType?: MismatchedNodeOutputTypeFlowValidationDetails;
  incompatibleConnectionDataType?: IncompatibleConnectionDataTypeFlowValidationDetails;
  missingConnectionConfiguration?: MissingConnectionConfigurationFlowValidationDetails;
  missingDefaultCondition?: MissingDefaultConditionFlowValidationDetails;
  missingEndingNodes?: Record<string, unknown>;
  missingNodeConfiguration?: MissingNodeConfigurationFlowValidationDetails;
  missingNodeInput?: MissingNodeInputFlowValidationDetails;
  missingNodeOutput?: MissingNodeOutputFlowValidationDetails;
  missingStartingNodes?: Record<string, unknown>;
  multipleNodeInputConnections?: MultipleNodeInputConnectionsFlowValidationDetails;
  unfulfilledNodeInput?: UnfulfilledNodeInputFlowValidationDetails;
  unsatisfiedConnectionConditions?: UnsatisfiedConnectionConditionsFlowValidationDetails;
  unspecified?: Record<string, unknown>;
  unknownNodeInput?: UnknownNodeInputFlowValidationDetails;
  unknownNodeOutput?: UnknownNodeOutputFlowValidationDetails;
  missingLoopInputNode?: MissingLoopInputNodeFlowValidationDetails;
  missingLoopControllerNode?: MissingLoopControllerNodeFlowValidationDetails;
  multipleLoopInputNodes?: MultipleLoopInputNodesFlowValidationDetails;
  multipleLoopControllerNodes?: MultipleLoopControllerNodesFlowValidationDetails;
  loopIncompatibleNodeType?: LoopIncompatibleNodeTypeFlowValidationDetails;
  invalidLoopBoundary?: InvalidLoopBoundaryFlowValidationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowValidationDetailsSchema: Schema<FlowValidationDetails> = s.object<FlowValidationDetails>(
  {
    cyclicConnection: s.optional(s.lazy(() => cyclicConnectionFlowValidationDetailsSchema)),
    duplicateConnections: s.optional(s.lazy(() => duplicateConnectionsFlowValidationDetailsSchema)),
    duplicateConditionExpression: s.optional(
      s.lazy(() => duplicateConditionExpressionFlowValidationDetailsSchema),
    ),
    unreachableNode: s.optional(s.lazy(() => unreachableNodeFlowValidationDetailsSchema)),
    unknownConnectionSource: s.optional(s.lazy(() => unknownConnectionSourceFlowValidationDetailsSchema)),
    unknownConnectionSourceOutput: s.optional(
      s.lazy(() => unknownConnectionSourceOutputFlowValidationDetailsSchema),
    ),
    unknownConnectionTarget: s.optional(s.lazy(() => unknownConnectionTargetFlowValidationDetailsSchema)),
    unknownConnectionTargetInput: s.optional(
      s.lazy(() => unknownConnectionTargetInputFlowValidationDetailsSchema),
    ),
    unknownConnectionCondition: s.optional(
      s.lazy(() => unknownConnectionConditionFlowValidationDetailsSchema),
    ),
    malformedConditionExpression: s.optional(
      s.lazy(() => malformedConditionExpressionFlowValidationDetailsSchema),
    ),
    malformedNodeInputExpression: s.optional(
      s.lazy(() => malformedNodeInputExpressionFlowValidationDetailsSchema),
    ),
    mismatchedNodeInputType: s.optional(s.lazy(() => mismatchedNodeInputTypeFlowValidationDetailsSchema)),
    mismatchedNodeOutputType: s.optional(s.lazy(() => mismatchedNodeOutputTypeFlowValidationDetailsSchema)),
    incompatibleConnectionDataType: s.optional(
      s.lazy(() => incompatibleConnectionDataTypeFlowValidationDetailsSchema),
    ),
    missingConnectionConfiguration: s.optional(
      s.lazy(() => missingConnectionConfigurationFlowValidationDetailsSchema),
    ),
    missingDefaultCondition: s.optional(s.lazy(() => missingDefaultConditionFlowValidationDetailsSchema)),
    missingEndingNodes: s.optional(s.record(s.string(), s.unknown())),
    missingNodeConfiguration: s.optional(s.lazy(() => missingNodeConfigurationFlowValidationDetailsSchema)),
    missingNodeInput: s.optional(s.lazy(() => missingNodeInputFlowValidationDetailsSchema)),
    missingNodeOutput: s.optional(s.lazy(() => missingNodeOutputFlowValidationDetailsSchema)),
    missingStartingNodes: s.optional(s.record(s.string(), s.unknown())),
    multipleNodeInputConnections: s.optional(
      s.lazy(() => multipleNodeInputConnectionsFlowValidationDetailsSchema),
    ),
    unfulfilledNodeInput: s.optional(s.lazy(() => unfulfilledNodeInputFlowValidationDetailsSchema)),
    unsatisfiedConnectionConditions: s.optional(
      s.lazy(() => unsatisfiedConnectionConditionsFlowValidationDetailsSchema),
    ),
    unspecified: s.optional(s.record(s.string(), s.unknown())),
    unknownNodeInput: s.optional(s.lazy(() => unknownNodeInputFlowValidationDetailsSchema)),
    unknownNodeOutput: s.optional(s.lazy(() => unknownNodeOutputFlowValidationDetailsSchema)),
    missingLoopInputNode: s.optional(s.lazy(() => missingLoopInputNodeFlowValidationDetailsSchema)),
    missingLoopControllerNode: s.optional(s.lazy(() => missingLoopControllerNodeFlowValidationDetailsSchema)),
    multipleLoopInputNodes: s.optional(s.lazy(() => multipleLoopInputNodesFlowValidationDetailsSchema)),
    multipleLoopControllerNodes: s.optional(
      s.lazy(() => multipleLoopControllerNodesFlowValidationDetailsSchema),
    ),
    loopIncompatibleNodeType: s.optional(s.lazy(() => loopIncompatibleNodeTypeFlowValidationDetailsSchema)),
    invalidLoopBoundary: s.optional(s.lazy(() => invalidLoopBoundaryFlowValidationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
