import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpanContext = {
  /**
   * The unique identifier of the session containing this span. Sessions represent complete
   * conversation flows and are detected using configurable SessionTimeoutMinutes (default 15
   * minutes).
   */
  sessionId: string;
  /**
   * The unique identifier of the trace containing this span. Traces represent individual
   * request-response interactions within a session and group related spans together.
   */
  traceId?: string;
  /**
   * The unique identifier of the specific span being referenced. Spans represent individual
   * operations like tool calls, model invocations, or other discrete actions within the agent's
   * execution.
   */
  spanId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spanContextSchema: Schema<SpanContext> = s.object<SpanContext>(
  {
    sessionId: s.string(),
    traceId: s.optional(s.string()),
    spanId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
