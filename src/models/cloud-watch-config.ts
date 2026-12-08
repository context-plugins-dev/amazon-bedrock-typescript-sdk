import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ConfigSchema, type S3Config } from "./s3-config.js";

export type CloudWatchConfig = {
  /** The log group name. */
  logGroupName: string;
  /** The role Amazon Resource Name (ARN). */
  roleArn: string;
  largeDataDeliveryS3Config?: S3Config;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchConfigSchema: Schema<CloudWatchConfig> = s.object<CloudWatchConfig>(
  {
    logGroupName: s.string(),
    roleArn: s.string(),
    largeDataDeliveryS3Config: s.optional(s.lazy(() => s3ConfigSchema)),
  },
  { additionalProperties: s.json() },
);
