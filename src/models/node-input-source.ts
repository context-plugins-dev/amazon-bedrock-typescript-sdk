import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeInputSource = {
  /** The name of the source node that provides the input data. */
  nodeName: string;
  /** The name of the output field from the source node. */
  outputFieldName: string;
  /** The expression used to extract data from the source. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInputSourceSchema: Schema<NodeInputSource> = s.object<NodeInputSource>(
  {
    nodeName: s.string(),
    outputFieldName: s.string(),
    expression: s.string(),
  },
  { additionalProperties: s.json() },
);
