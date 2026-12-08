import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incompatibleNodeTypeSchema, type IncompatibleNodeType } from "./incompatible-node-type.js";

export type LoopIncompatibleNodeTypeFlowValidationDetails = {
  /** The Loop container node that contains an incompatible node. */
  node: string;
  /**
   * The node type of the incompatible node in the DoWhile loop. Some node types, like a condition
   * node, aren't allowed in a DoWhile loop.
   */
  incompatibleNodeType: IncompatibleNodeType;
  /** The node that's incompatible in the DoWhile loop. */
  incompatibleNodeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loopIncompatibleNodeTypeFlowValidationDetailsSchema: Schema<LoopIncompatibleNodeTypeFlowValidationDetails> =
  s.object<LoopIncompatibleNodeTypeFlowValidationDetails>(
    {
      node: s.string(),
      incompatibleNodeType: incompatibleNodeTypeSchema,
      incompatibleNodeName: s.string(),
    },
    { additionalProperties: s.json() },
  );
