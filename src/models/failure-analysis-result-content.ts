import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCategoryClusterSchema, type FailureCategoryCluster } from "./failure-category-cluster.js";

export type FailureAnalysisResultContent = {
  /** The list of failure category clusters identified across analyzed sessions. */
  failures: FailureCategoryCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureAnalysisResultContentSchema: Schema<FailureAnalysisResultContent> =
  s.object<FailureAnalysisResultContent>(
    {
      failures: s.array(s.lazy(() => failureCategoryClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
