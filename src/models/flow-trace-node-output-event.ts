import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTraceNodeOutputFieldSchema,
  type FlowTraceNodeOutputField,
} from "./flow-trace-node-output-field.js";

export type FlowTraceNodeOutputEvent = {
  /** The name of the node that yielded the output. */
  nodeName: string;
  /** The date and time that the trace was returned. */
  timestamp: Date;
  /** An array of objects containing information about each field in the output. */
  fields: FlowTraceNodeOutputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeOutputEventSchema: Schema<FlowTraceNodeOutputEvent> =
  s.object<FlowTraceNodeOutputEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      fields: s.array(s.lazy(() => flowTraceNodeOutputFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
