import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFlowNodeOutputSchema, type TypeFlowNodeOutput } from "./type-flow-node-output.js";

export type FlowNodeOutput = {
  /** A name for the output that you can reference. */
  name: string;
  /**
   * The data type of the output. If the output doesn't match this type at runtime, a validation
   * error will be thrown.
   */
  type: TypeFlowNodeOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowNodeOutputSchema: Schema<FlowNodeOutput> = s.object<FlowNodeOutput>(
  {
    name: s.string(),
    type: typeFlowNodeOutputSchema,
  },
  { additionalProperties: s.json() },
);
