import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import {
  flowTraceNodeInputContentSchema,
  type FlowTraceNodeInputContent,
} from "./flow-trace-node-input-content.js";
import {
  flowTraceNodeInputExecutionChainItemSchema,
  type FlowTraceNodeInputExecutionChainItem,
} from "./flow-trace-node-input-execution-chain-item.js";
import {
  flowTraceNodeInputSourceSchema,
  type FlowTraceNodeInputSource,
} from "./flow-trace-node-input-source.js";
import {
  typeFlowTraceNodeInputFieldSchema,
  type TypeFlowTraceNodeInputField,
} from "./type-flow-trace-node-input-field.js";

export type FlowTraceNodeInputField = {
  /** The name of the node input. */
  nodeInputName: string;
  /** Exactly one member is set. */
  content: FlowTraceNodeInputContent;
  source?: FlowTraceNodeInputSource;
  /** The data type of the input field for compatibility validation. */
  type?: TypeFlowTraceNodeInputField;
  /** The category of the input field. */
  category?: Category;
  /** The execution path through nested nodes like iterators and loops. */
  executionChain?: FlowTraceNodeInputExecutionChainItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeInputFieldSchema: Schema<FlowTraceNodeInputField> =
  s.object<FlowTraceNodeInputField>(
    {
      nodeInputName: s.string(),
      content: flowTraceNodeInputContentSchema,
      source: s.optional(s.lazy(() => flowTraceNodeInputSourceSchema)),
      type: s.optional(s.lazy(() => typeFlowTraceNodeInputFieldSchema)),
      category: s.optional(s.lazy(() => categorySchema)),
      executionChain: s.optional(s.array(s.lazy(() => flowTraceNodeInputExecutionChainItemSchema))),
    },
    { additionalProperties: s.json() },
  );
