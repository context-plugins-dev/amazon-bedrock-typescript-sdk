import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3CertificateConfiguration = {
  /** The URI of the Amazon S3 object that contains the PEM-encoded certificate. */
  uri: string;
  /**
   * The account ID of the Amazon S3 bucket owner. This ID is used for cross-account access to the
   * bucket.
   */
  bucketOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3CertificateConfigurationSchema: Schema<S3CertificateConfiguration> =
  s.object<S3CertificateConfiguration>(
    {
      uri: s.string(),
      bucketOwnerAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
