import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tracePartSchema, type TracePart } from "./trace-part.js";

/** Exactly one member is set. */
export type NodeTraceElements = {
  /** Agent trace information for the node execution. */
  agentTraces?: TracePart[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeTraceElementsSchema: Schema<NodeTraceElements> = s.object<NodeTraceElements>(
  {
    agentTraces: s.optional(s.array(s.lazy(() => tracePartSchema))),
  },
  { additionalProperties: s.json() },
);
