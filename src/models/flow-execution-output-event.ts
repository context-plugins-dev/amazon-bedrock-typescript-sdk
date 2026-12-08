import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOutputFieldSchema, type FlowOutputField } from "./flow-output-field.js";

export type FlowExecutionOutputEvent = {
  /** The name of the node that produces the outputs. */
  nodeName: string;
  /** The timestamp when the outputs are produced. */
  timestamp: Date;
  /** A list of output fields produced by the flow. */
  fields: FlowOutputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionOutputEventSchema: Schema<FlowExecutionOutputEvent> =
  s.object<FlowExecutionOutputEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      fields: s.array(s.lazy(() => flowOutputFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
