import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customOrchestrationTraceEventSchema,
  type CustomOrchestrationTraceEvent,
} from "./custom-orchestration-trace-event.js";

export type CustomOrchestrationTrace = {
  /** The unique identifier of the trace. */
  traceId?: string;
  event?: CustomOrchestrationTraceEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOrchestrationTraceSchema: Schema<CustomOrchestrationTrace> =
  s.object<CustomOrchestrationTrace>(
    {
      traceId: s.optional(s.string()),
      event: s.optional(s.lazy(() => customOrchestrationTraceEventSchema)),
    },
    { additionalProperties: s.json() },
  );
