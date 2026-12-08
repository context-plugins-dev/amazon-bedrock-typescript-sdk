import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncInputConfiguration = {
  /** Input data as bytes */
  bytes?: string;
  /** S3 URI of the input data */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncInputConfigurationSchema: Schema<SyncInputConfiguration> = s.object<SyncInputConfiguration>(
  {
    bytes: s.optional(s.string()),
    s3Uri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
