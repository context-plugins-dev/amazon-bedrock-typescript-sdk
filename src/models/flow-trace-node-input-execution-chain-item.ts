import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeFlowTraceNodeInputExecutionChainItemSchema,
  type TypeFlowTraceNodeInputExecutionChainItem,
} from "./type-flow-trace-node-input-execution-chain-item.js";

export type FlowTraceNodeInputExecutionChainItem = {
  /** The name of the node in the execution chain. */
  nodeName: string;
  /** The index position of this item in the execution chain. */
  index?: number;
  /** The type of execution chain item. Supported values are Iterator and Loop. */
  type: TypeFlowTraceNodeInputExecutionChainItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeInputExecutionChainItemSchema: Schema<FlowTraceNodeInputExecutionChainItem> =
  s.object<FlowTraceNodeInputExecutionChainItem>(
    {
      nodeName: s.string(),
      index: s.optional(s.int()),
      type: typeFlowTraceNodeInputExecutionChainItemSchema,
    },
    { additionalProperties: s.json() },
  );
