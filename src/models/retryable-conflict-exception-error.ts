import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryableConflictExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryableConflictExceptionErrorSchema: Schema<RetryableConflictExceptionError> =
  s.object<RetryableConflictExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
