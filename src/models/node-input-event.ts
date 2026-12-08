import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeInputFieldSchema, type NodeInputField } from "./node-input-field.js";

export type NodeInputEvent = {
  /** The name of the node that received the inputs. */
  nodeName: string;
  /** The timestamp when the inputs were provided to the node. */
  timestamp: Date;
  /** A list of input fields provided to the node. */
  fields: NodeInputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInputEventSchema: Schema<NodeInputEvent> = s.object<NodeInputEvent>(
  {
    nodeName: s.string(),
    timestamp: s.dateTime(),
    fields: s.array(s.lazy(() => nodeInputFieldSchema)),
  },
  { additionalProperties: s.json() },
);
