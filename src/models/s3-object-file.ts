import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ObjectFile = {
  /** The uri of the s3 object. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectFileSchema: Schema<S3ObjectFile> = s.object<S3ObjectFile>(
  {
    uri: s.string(),
  },
  { additionalProperties: s.json() },
);
