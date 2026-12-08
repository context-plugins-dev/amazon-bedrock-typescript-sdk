import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeNodeInputExecutionChainItemSchema,
  type TypeNodeInputExecutionChainItem,
} from "./type-node-input-execution-chain-item.js";

export type NodeInputExecutionChainItem = {
  /** The name of the node in the execution chain. */
  nodeName: string;
  /** The index position of this item in the execution chain. */
  index?: number;
  /** The type of execution chain item. Supported values are Iterator and Loop. */
  type: TypeNodeInputExecutionChainItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInputExecutionChainItemSchema: Schema<NodeInputExecutionChainItem> =
  s.object<NodeInputExecutionChainItem>(
    {
      nodeName: s.string(),
      index: s.optional(s.int()),
      type: typeNodeInputExecutionChainItemSchema,
    },
    { additionalProperties: s.json() },
  );
