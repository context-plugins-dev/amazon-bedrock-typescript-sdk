import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Identifier = {
  /** The name of the S3 bucket. */
  s3BucketName?: string;
  /** The S3 object key for the S3 resource. */
  s3ObjectKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3IdentifierSchema: Schema<S3Identifier> = s.object<S3Identifier>(
  {
    s3BucketName: s.optional(s.string()),
    s3ObjectKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
