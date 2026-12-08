import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionSummaryClusterSchema, type ExecutionSummaryCluster } from "./execution-summary-cluster.js";

export type ExecutionSummaryClusteringResultContent = {
  /** The list of execution summary clusters identified across analyzed sessions. */
  executionSummaries: ExecutionSummaryCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionSummaryClusteringResultContentSchema: Schema<ExecutionSummaryClusteringResultContent> =
  s.object<ExecutionSummaryClusteringResultContent>(
    {
      executionSummaries: s.array(s.lazy(() => executionSummaryClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
