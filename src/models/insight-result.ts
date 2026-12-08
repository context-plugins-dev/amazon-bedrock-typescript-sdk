import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightRootCauseSchema, type InsightRootCause } from "./insight-root-cause.js";
import { sampleSessionSchema, type SampleSession } from "./sample-session.js";

export type InsightResult = {
  /** The type of insight. FAILURE indicates a group of related failures. @default "FAILURE" */
  type?: "FAILURE";
  /**
   * A generated label for the insight. The name is not an identifier and can differ between batch
   * evaluations.
   */
  name: string;
  /** A description of the failure pattern that the insight represents. */
  description: string;
  /** The timestamp when the insight was generated. */
  createdAt: string;
  /** The number of distinct sessions affected by the insight. */
  affectedSessionCount?: number;
  /**
   * A sample of up to 10 sessions affected by the insight. Returned only when the insight has no
   * root causes. Otherwise, sample sessions are returned for each root cause.
   */
  sampleSessions?: SampleSession[];
  /** The root causes identified for the insight. */
  rootCauses?: InsightRootCause[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightResultSchema: Schema<InsightResult> = s.object<InsightResult>(
  {
    type: s.defaulted(s.literal("FAILURE"), "FAILURE"),
    name: s.string(),
    description: s.string(),
    createdAt: s.string(),
    affectedSessionCount: s.optional(s.int()),
    sampleSessions: s.optional(s.array(s.lazy(() => sampleSessionSchema))),
    rootCauses: s.optional(s.array(s.lazy(() => insightRootCauseSchema))),
  },
  { additionalProperties: s.json() },
);
