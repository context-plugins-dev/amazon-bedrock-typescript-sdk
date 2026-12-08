import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTraceNodeInputFieldSchema,
  type FlowTraceNodeInputField,
} from "./flow-trace-node-input-field.js";

export type FlowTraceNodeInputEvent = {
  /** The name of the node that received the input. */
  nodeName: string;
  /** The date and time that the trace was returned. */
  timestamp: Date;
  /** An array of objects containing information about each field in the input. */
  fields: FlowTraceNodeInputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeInputEventSchema: Schema<FlowTraceNodeInputEvent> =
  s.object<FlowTraceNodeInputEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      fields: s.array(s.lazy(() => flowTraceNodeInputFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
