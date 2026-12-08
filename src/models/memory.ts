import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memorySessionSummarySchema, type MemorySessionSummary } from "./memory-session-summary.js";

/** Exactly one member is set. */
export type Memory = {
  sessionSummary?: MemorySessionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memorySchema: Schema<Memory> = s.object<Memory>(
  {
    sessionSummary: s.optional(s.lazy(() => memorySessionSummarySchema)),
  },
  { additionalProperties: s.json() },
);
