import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How fulfillment of the action is handled. For more information, see Handling fulfillment of the
 * action.
 */
export const ExecutionType = {
  Lambda: "LAMBDA",
  ReturnControl: "RETURN_CONTROL",
} as const;
export type ExecutionType = (typeof ExecutionType)[keyof typeof ExecutionType] | (string & {});

export const executionTypeSchema: EnumSchema<ExecutionType> = s.enumOf<ExecutionType>(ExecutionType);
