import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Source = {
  /** Amazon S3 URI of the JSONL file (for example, s3://my-bucket/path/to/examples.jsonl). */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3SourceSchema: Schema<S3Source> = s.object<S3Source>(
  {
    s3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
