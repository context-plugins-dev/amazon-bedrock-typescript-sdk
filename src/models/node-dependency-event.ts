import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeTraceElementsSchema, type NodeTraceElements } from "./node-trace-elements.js";

export type NodeDependencyEvent = {
  /** The name of the node that generated the dependency trace. */
  nodeName: string;
  /** The date and time that the dependency trace was generated. */
  timestamp: Date;
  /** Exactly one member is set. */
  traceElements: NodeTraceElements;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeDependencyEventSchema: Schema<NodeDependencyEvent> = s.object<NodeDependencyEvent>(
  {
    nodeName: s.string(),
    timestamp: s.dateTime(),
    traceElements: nodeTraceElementsSchema,
  },
  { additionalProperties: s.json() },
);
