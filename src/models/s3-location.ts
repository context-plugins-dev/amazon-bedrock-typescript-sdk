import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** An object URI starting with s3://. */
  uri: string;
  /** If the bucket belongs to another AWS account, specify that account's ID. */
  bucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    uri: s.string(),
    bucketOwner: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
