import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AsyncInvokeS3OutputDataConfig = {
  /** An object URI starting with s3://. */
  s3Uri: string;
  /** A KMS encryption key ID. */
  kmsKeyId?: string;
  /** If the bucket belongs to another AWS account, specify that account's ID. */
  bucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asyncInvokeS3OutputDataConfigSchema: Schema<AsyncInvokeS3OutputDataConfig> =
  s.object<AsyncInvokeS3OutputDataConfig>(
    {
      s3Uri: s.string(),
      kmsKeyId: s.optional(s.string()),
      bucketOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
