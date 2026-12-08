import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DataSourceConfiguration = {
  /** The Amazon Resource Name (ARN) of the S3 bucket that contains your data. */
  bucketArn: string;
  /**
   * A list of S3 prefixes to include certain files or content. For more information, see Organizing
   * objects using prefixes.
   */
  inclusionPrefixes?: string[];
  /** The account ID for the owner of the S3 bucket. */
  bucketOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataSourceConfigurationSchema: Schema<S3DataSourceConfiguration> =
  s.object<S3DataSourceConfiguration>(
    {
      bucketArn: s.string(),
      inclusionPrefixes: s.optional(s.array(s.string())),
      bucketOwnerAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
