import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleSessionSchema, type SampleSession } from "./sample-session.js";

export type InsightRootCause = {
  /** A generated label for the root cause. */
  name: string;
  /** An explanation of how the root cause leads to the failures in the insight. */
  explanation: string;
  /**
   * The number of distinct sessions affected by the root cause. A session can be affected by more
   * than one root cause of the same insight.
   */
  affectedSessionCount?: number;
  /** A suggested change to the agent that addresses the root cause. */
  suggestedFix?: string;
  /** A sample of up to 10 sessions affected by the root cause. */
  sampleSessions?: SampleSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightRootCauseSchema: Schema<InsightRootCause> = s.object<InsightRootCause>(
  {
    name: s.string(),
    explanation: s.string(),
    affectedSessionCount: s.optional(s.int()),
    suggestedFix: s.optional(s.string()),
    sampleSessions: s.optional(s.array(s.lazy(() => sampleSessionSchema))),
  },
  { additionalProperties: s.json() },
);
