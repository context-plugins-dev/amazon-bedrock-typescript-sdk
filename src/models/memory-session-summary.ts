import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemorySessionSummary = {
  /** The unique identifier of the memory where the session summary is stored. */
  memoryId?: string;
  /** The identifier for this session. */
  sessionId?: string;
  /** The start time for this session. */
  sessionStartTime?: Date;
  /** The time when the memory duration for the session is set to end. */
  sessionExpiryTime?: Date;
  /** The summarized text for this session. */
  summaryText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memorySessionSummarySchema: Schema<MemorySessionSummary> = s.object<MemorySessionSummary>(
  {
    memoryId: s.optional(s.string()),
    sessionId: s.optional(s.string()),
    sessionStartTime: s.optional(s.dateTime()),
    sessionExpiryTime: s.optional(s.dateTime()),
    summaryText: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
