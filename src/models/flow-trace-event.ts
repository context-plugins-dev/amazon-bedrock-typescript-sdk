import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTraceSchema, type FlowTrace } from "./flow-trace.js";

export type FlowTraceEvent = {
  /** Exactly one member is set. */
  trace: FlowTrace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceEventSchema: Schema<FlowTraceEvent> = s.object<FlowTraceEvent>(
  {
    trace: flowTraceSchema,
  },
  { additionalProperties: s.json() },
);
