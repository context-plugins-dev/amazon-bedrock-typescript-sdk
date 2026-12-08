import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { affectedSessionSchema, type AffectedSession } from "./affected-session.js";

export type RootCauseCluster = {
  /** The unique identifier of the root cause cluster. */
  clusterId: number;
  /** The name of the root cause cluster. */
  name: string;
  /** The root cause explanation for this cluster of failures. */
  rootCause: string;
  /** The recommended fix for this root cause. */
  recommendation: string;
  /** The number of sessions affected by this root cause. */
  affectedSessionCount: number;
  /** The list of sessions affected by this root cause. */
  affectedSessions: AffectedSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootCauseClusterSchema: Schema<RootCauseCluster> = s.object<RootCauseCluster>(
  {
    clusterId: s.int(),
    name: s.string(),
    rootCause: s.string(),
    recommendation: s.string(),
    affectedSessionCount: s.int(),
    affectedSessions: s.array(s.lazy(() => affectedSessionSchema)),
  },
  { additionalProperties: s.json() },
);
