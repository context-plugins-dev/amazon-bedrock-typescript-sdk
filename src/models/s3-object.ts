import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Object = {
  /** S3 uri. */
  s3Uri: string;
  /** S3 object version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectSchema: Schema<S3Object> = s.object<S3Object>(
  {
    s3Uri: s.string(),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
