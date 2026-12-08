import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelInvocationJobS3OutputDataConfig = {
  /** The S3 location of the output data. */
  s3Uri: string;
  /** The unique identifier of the key that encrypts the S3 location of the output data. */
  s3EncryptionKeyId?: string;
  /**
   * The ID of the Amazon Web Services account that owns the S3 bucket containing the output data.
   */
  s3BucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationJobS3OutputDataConfigSchema: Schema<ModelInvocationJobS3OutputDataConfig> =
  s.object<ModelInvocationJobS3OutputDataConfig>(
    {
      s3Uri: s.string(),
      s3EncryptionKeyId: s.optional(s.string()),
      s3BucketOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
