import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeOutputFieldSchema, type NodeOutputField } from "./node-output-field.js";

export type NodeOutputEvent = {
  /** The name of the node that produced the outputs. */
  nodeName: string;
  /** The timestamp when the outputs were produced by the node. */
  timestamp: Date;
  /** A list of output fields produced by the node. */
  fields: NodeOutputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeOutputEventSchema: Schema<NodeOutputEvent> = s.object<NodeOutputEvent>(
  {
    nodeName: s.string(),
    timestamp: s.dateTime(),
    fields: s.array(s.lazy(() => nodeOutputFieldSchema)),
  },
  { additionalProperties: s.json() },
);
