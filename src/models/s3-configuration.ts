import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Configuration = {
  /**
   * The URI of the Amazon S3 object. This URI specifies the location of the object in Amazon S3.
   */
  uri?: string;
  /**
   * The account ID of the Amazon S3 bucket owner. This ID is used for cross-account access to the
   * bucket.
   */
  bucketOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigurationSchema: Schema<S3Configuration> = s.object<S3Configuration>(
  {
    uri: s.optional(s.string()),
    bucketOwnerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
