import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteEvaluationJobError = {
  /** The ARN of the evaluation job being deleted. */
  jobIdentifier: string;
  /** A HTTP status code of the evaluation job being deleted. */
  code: string;
  /** A status message about the evaluation job deletion. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteEvaluationJobErrorSchema: Schema<BatchDeleteEvaluationJobError> =
  s.object<BatchDeleteEvaluationJobError>(
    {
      jobIdentifier: s.string(),
      code: s.string(),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
