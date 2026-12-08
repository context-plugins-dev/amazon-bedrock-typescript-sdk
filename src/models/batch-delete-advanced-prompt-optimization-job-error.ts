import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteAdvancedPromptOptimizationJobError = {
  /** The identifier of the job that could not be deleted. */
  jobIdentifier: string;
  /** The error code for the deletion failure. */
  code: string;
  /** A message describing the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteAdvancedPromptOptimizationJobErrorSchema: Schema<BatchDeleteAdvancedPromptOptimizationJobError> =
  s.object<BatchDeleteAdvancedPromptOptimizationJobError>(
    {
      jobIdentifier: s.string(),
      code: s.string(),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
