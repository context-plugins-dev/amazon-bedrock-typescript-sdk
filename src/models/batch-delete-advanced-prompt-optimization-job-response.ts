import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteAdvancedPromptOptimizationJobErrorSchema,
  type BatchDeleteAdvancedPromptOptimizationJobError,
} from "./batch-delete-advanced-prompt-optimization-job-error.js";
import {
  batchDeleteAdvancedPromptOptimizationJobItemSchema,
  type BatchDeleteAdvancedPromptOptimizationJobItem,
} from "./batch-delete-advanced-prompt-optimization-job-item.js";

export type BatchDeleteAdvancedPromptOptimizationJobResponse = {
  /** A list of errors encountered during batch deletion. */
  errors: BatchDeleteAdvancedPromptOptimizationJobError[];
  /** A list of successfully deleted advanced prompt optimization jobs. */
  advancedPromptOptimizationJobs: BatchDeleteAdvancedPromptOptimizationJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteAdvancedPromptOptimizationJobResponseSchema: Schema<BatchDeleteAdvancedPromptOptimizationJobResponse> =
  s.object<BatchDeleteAdvancedPromptOptimizationJobResponse>(
    {
      errors: s.array(s.lazy(() => batchDeleteAdvancedPromptOptimizationJobErrorSchema)),
      advancedPromptOptimizationJobs: s.array(
        s.lazy(() => batchDeleteAdvancedPromptOptimizationJobItemSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
