import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobStatusBatchDeleteAdvancedPromptOptimizationJobItemSchema,
  type JobStatusBatchDeleteAdvancedPromptOptimizationJobItem,
} from "./job-status-batch-delete-advanced-prompt-optimization-job-item.js";

export type BatchDeleteAdvancedPromptOptimizationJobItem = {
  /** The identifier of the deleted job. */
  jobIdentifier: string;
  /** The status of the deleted job. */
  jobStatus: JobStatusBatchDeleteAdvancedPromptOptimizationJobItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteAdvancedPromptOptimizationJobItemSchema: Schema<BatchDeleteAdvancedPromptOptimizationJobItem> =
  s.object<BatchDeleteAdvancedPromptOptimizationJobItem>(
    {
      jobIdentifier: s.string(),
      jobStatus: jobStatusBatchDeleteAdvancedPromptOptimizationJobItemSchema,
    },
    { additionalProperties: s.json() },
  );
