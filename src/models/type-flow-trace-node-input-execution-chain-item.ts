import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of execution chain item. Supported values are Iterator and Loop. */
export const TypeFlowTraceNodeInputExecutionChainItem = {
  Iterator: "Iterator",
  Loop: "Loop",
} as const;
export type TypeFlowTraceNodeInputExecutionChainItem =
  | (typeof TypeFlowTraceNodeInputExecutionChainItem)[keyof typeof TypeFlowTraceNodeInputExecutionChainItem]
  | (string & {});

export const typeFlowTraceNodeInputExecutionChainItemSchema: EnumSchema<TypeFlowTraceNodeInputExecutionChainItem> =
  s.enumOf<TypeFlowTraceNodeInputExecutionChainItem>(TypeFlowTraceNodeInputExecutionChainItem);
