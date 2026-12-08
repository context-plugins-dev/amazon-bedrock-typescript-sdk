import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTraceNodeOutputContentSchema,
  type FlowTraceNodeOutputContent,
} from "./flow-trace-node-output-content.js";
import {
  flowTraceNodeOutputNextSchema,
  type FlowTraceNodeOutputNext,
} from "./flow-trace-node-output-next.js";
import {
  typeFlowTraceNodeOutputFieldSchema,
  type TypeFlowTraceNodeOutputField,
} from "./type-flow-trace-node-output-field.js";

export type FlowTraceNodeOutputField = {
  /** The name of the node output. */
  nodeOutputName: string;
  /** Exactly one member is set. */
  content: FlowTraceNodeOutputContent;
  /** The next node that receives output data from this field. */
  next?: FlowTraceNodeOutputNext[];
  /** The data type of the output field for compatibility validation. */
  type?: TypeFlowTraceNodeOutputField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeOutputFieldSchema: Schema<FlowTraceNodeOutputField> =
  s.object<FlowTraceNodeOutputField>(
    {
      nodeOutputName: s.string(),
      content: flowTraceNodeOutputContentSchema,
      next: s.optional(s.array(s.lazy(() => flowTraceNodeOutputNextSchema))),
      type: s.optional(s.lazy(() => typeFlowTraceNodeOutputFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
