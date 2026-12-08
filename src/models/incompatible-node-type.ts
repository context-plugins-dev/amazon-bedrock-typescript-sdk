import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The node type of the incompatible node in the DoWhile loop. Some node types, like a condition
 * node, aren't allowed in a DoWhile loop.
 */
export const IncompatibleNodeType = {
  Input: "Input",
  Condition: "Condition",
  Iterator: "Iterator",
  Collector: "Collector",
} as const;
export type IncompatibleNodeType =
  | (typeof IncompatibleNodeType)[keyof typeof IncompatibleNodeType]
  | (string & {});

export const incompatibleNodeTypeSchema: EnumSchema<IncompatibleNodeType> =
  s.enumOf<IncompatibleNodeType>(IncompatibleNodeType);
