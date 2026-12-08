import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomOrchestrationTraceEvent = {
  /** The text that prompted the event at this step. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOrchestrationTraceEventSchema: Schema<CustomOrchestrationTraceEvent> =
  s.object<CustomOrchestrationTraceEvent>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
