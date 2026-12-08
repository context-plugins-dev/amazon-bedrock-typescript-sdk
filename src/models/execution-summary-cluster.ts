import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionSummaryAffectedSessionSchema,
  type ExecutionSummaryAffectedSession,
} from "./execution-summary-affected-session.js";

export type ExecutionSummaryCluster = {
  /** The unique identifier of the execution summary cluster. */
  clusterId: number;
  /** The name of the execution pattern cluster. */
  name: string;
  /** A description of the execution pattern. */
  description: string;
  /** The number of sessions with this execution pattern. */
  affectedSessionCount: number;
  /** The list of sessions with this execution pattern. */
  affectedSessions: ExecutionSummaryAffectedSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionSummaryClusterSchema: Schema<ExecutionSummaryCluster> =
  s.object<ExecutionSummaryCluster>(
    {
      clusterId: s.int(),
      name: s.string(),
      description: s.string(),
      affectedSessionCount: s.int(),
      affectedSessions: s.array(s.lazy(() => executionSummaryAffectedSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
