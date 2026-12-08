import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteEvaluationJobErrorSchema,
  type BatchDeleteEvaluationJobError,
} from "./batch-delete-evaluation-job-error.js";
import {
  batchDeleteEvaluationJobItemSchema,
  type BatchDeleteEvaluationJobItem,
} from "./batch-delete-evaluation-job-item.js";

export type BatchDeleteEvaluationJobResponse = {
  /**
   * A JSON object containing the HTTP status codes and the ARNs of evaluation jobs that failed to
   * be deleted.
   */
  errors: BatchDeleteEvaluationJobError[];
  /** The list of evaluation jobs for deletion. */
  evaluationJobs: BatchDeleteEvaluationJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteEvaluationJobResponseSchema: Schema<BatchDeleteEvaluationJobResponse> =
  s.object<BatchDeleteEvaluationJobResponse>(
    {
      errors: s.array(s.lazy(() => batchDeleteEvaluationJobErrorSchema)),
      evaluationJobs: s.array(s.lazy(() => batchDeleteEvaluationJobItemSchema)),
    },
    { additionalProperties: s.json() },
  );
