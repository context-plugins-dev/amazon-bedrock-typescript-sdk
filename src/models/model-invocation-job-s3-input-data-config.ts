import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3InputFormatSchema, type S3InputFormat } from "./s3-input-format.js";

export type ModelInvocationJobS3InputDataConfig = {
  /** The format of the input data. */
  s3InputFormat?: S3InputFormat;
  /** The S3 location of the input data. */
  s3Uri: string;
  /**
   * The ID of the Amazon Web Services account that owns the S3 bucket containing the input data.
   */
  s3BucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationJobS3InputDataConfigSchema: Schema<ModelInvocationJobS3InputDataConfig> =
  s.object<ModelInvocationJobS3InputDataConfig>(
    {
      s3InputFormat: s.optional(s.lazy(() => s3InputFormatSchema)),
      s3Uri: s.string(),
      s3BucketOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
