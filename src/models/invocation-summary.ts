import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvocationSummary = {
  /** The unique identifier for the session associated with the invocation. */
  sessionId: string;
  /** A unique identifier for the invocation in UUID format. */
  invocationId: string;
  /** The timestamp for when the invocation was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationSummarySchema: Schema<InvocationSummary> = s.object<InvocationSummary>(
  {
    sessionId: s.string(),
    invocationId: s.string(),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
