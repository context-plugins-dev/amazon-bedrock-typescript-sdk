import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomS3Location = {
  /** The S3 URI of the file containing the content to ingest. */
  uri: string;
  /**
   * The identifier of the Amazon Web Services account that owns the S3 bucket containing the
   * content to ingest.
   */
  bucketOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customS3LocationSchema: Schema<CustomS3Location> = s.object<CustomS3Location>(
  {
    uri: s.string(),
    bucketOwnerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
