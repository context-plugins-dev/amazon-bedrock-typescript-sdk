import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { nodeExecutionContentSchema, type NodeExecutionContent } from "./node-execution-content.js";
import {
  nodeInputExecutionChainItemSchema,
  type NodeInputExecutionChainItem,
} from "./node-input-execution-chain-item.js";
import { nodeInputSourceSchema, type NodeInputSource } from "./node-input-source.js";
import { typeNodeInputFieldSchema, type TypeNodeInputField } from "./type-node-input-field.js";

export type NodeInputField = {
  /** The name of the input field as defined in the node's input schema. */
  name: string;
  /** Exactly one member is set. */
  content: NodeExecutionContent;
  source?: NodeInputSource;
  /** The data type of the input field for compatibility validation. */
  type?: TypeNodeInputField;
  /** The category of the input field. */
  category?: Category;
  /** The execution path through nested nodes like iterators and loops. */
  executionChain?: NodeInputExecutionChainItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInputFieldSchema: Schema<NodeInputField> = s.object<NodeInputField>(
  {
    name: s.string(),
    content: nodeExecutionContentSchema,
    source: s.optional(s.lazy(() => nodeInputSourceSchema)),
    type: s.optional(s.lazy(() => typeNodeInputFieldSchema)),
    category: s.optional(s.lazy(() => categorySchema)),
    executionChain: s.optional(s.array(s.lazy(() => nodeInputExecutionChainItemSchema))),
  },
  { additionalProperties: s.json() },
);
