import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeOutputNext = {
  /** The name of the next node that receives the output data. */
  nodeName: string;
  /** The name of the input field in the next node that receives the data. */
  inputFieldName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeOutputNextSchema: Schema<NodeOutputNext> = s.object<NodeOutputNext>(
  {
    nodeName: s.string(),
    inputFieldName: s.string(),
  },
  { additionalProperties: s.json() },
);
