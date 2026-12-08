import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputConfiguration = {
  /** S3 Uri */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputConfigurationSchema: Schema<OutputConfiguration> = s.object<OutputConfiguration>(
  {
    s3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
