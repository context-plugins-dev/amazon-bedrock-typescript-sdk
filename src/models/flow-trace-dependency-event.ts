import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { traceElementsSchema, type TraceElements } from "./trace-elements.js";

export type FlowTraceDependencyEvent = {
  /** The name of the node that generated the dependency trace. */
  nodeName: string;
  /** The date and time that the dependency trace was generated. */
  timestamp: Date;
  /** Exactly one member is set. */
  traceElements: TraceElements;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceDependencyEventSchema: Schema<FlowTraceDependencyEvent> =
  s.object<FlowTraceDependencyEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      traceElements: traceElementsSchema,
    },
    { additionalProperties: s.json() },
  );
