import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveTraceEventAttributesSchema,
  type AgenticRetrieveTraceEventAttributes,
} from "./agentic-retrieve-trace-event-attributes.js";

export type AgenticRetrieveTraceEvent = {
  /** The unique identifier of the trace event. */
  id: string;
  /** The timestamp when the trace event occurred. */
  timestamp: number;
  attributes: AgenticRetrieveTraceEventAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveTraceEventSchema: Schema<AgenticRetrieveTraceEvent> =
  s.object<AgenticRetrieveTraceEvent>(
    {
      id: s.string(),
      timestamp: s.int(),
      attributes: agenticRetrieveTraceEventAttributesSchema,
    },
    { additionalProperties: s.json() },
  );
