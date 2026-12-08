import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvocationStepSummary = {
  /** The unique identifier for the session associated with the invocation step. */
  sessionId: string;
  /** A unique identifier for the invocation in UUID format. */
  invocationId: string;
  /** The unique identifier (in UUID format) for the invocation step. */
  invocationStepId: string;
  /** The timestamp for when the invocation step was created. */
  invocationStepTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationStepSummarySchema: Schema<InvocationStepSummary> = s.object<InvocationStepSummary>(
  {
    sessionId: s.string(),
    invocationId: s.string(),
    invocationStepId: s.string(),
    invocationStepTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
