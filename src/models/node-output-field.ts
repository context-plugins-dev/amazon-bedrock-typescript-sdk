import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeExecutionContentSchema, type NodeExecutionContent } from "./node-execution-content.js";
import { nodeOutputNextSchema, type NodeOutputNext } from "./node-output-next.js";
import { typeNodeOutputFieldSchema, type TypeNodeOutputField } from "./type-node-output-field.js";

export type NodeOutputField = {
  /** The name of the output field as defined in the node's output schema. */
  name: string;
  /** Exactly one member is set. */
  content: NodeExecutionContent;
  /** The next node that receives output data from this field. */
  next?: NodeOutputNext[];
  /** The data type of the output field for compatibility validation. */
  type?: TypeNodeOutputField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeOutputFieldSchema: Schema<NodeOutputField> = s.object<NodeOutputField>(
  {
    name: s.string(),
    content: nodeExecutionContentSchema,
    next: s.optional(s.array(s.lazy(() => nodeOutputNextSchema))),
    type: s.optional(s.lazy(() => typeNodeOutputFieldSchema)),
  },
  { additionalProperties: s.json() },
);
