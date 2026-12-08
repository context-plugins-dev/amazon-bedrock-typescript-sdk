import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationOutputDataConfig = {
  /** The Amazon S3 URI where the results of the evaluation job are saved. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationOutputDataConfigSchema: Schema<EvaluationOutputDataConfig> =
  s.object<EvaluationOutputDataConfig>(
    {
      s3Uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
