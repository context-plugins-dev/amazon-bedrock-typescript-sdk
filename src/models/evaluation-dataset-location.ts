import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluationDatasetLocation = {
  /** The S3 URI of the S3 bucket specified in the job. */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationDatasetLocationSchema: Schema<EvaluationDatasetLocation> =
  s.object<EvaluationDatasetLocation>(
    {
      s3Uri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
