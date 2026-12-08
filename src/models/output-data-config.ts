import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputDataConfig = {
  /** The S3 URI where the output data is stored. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDataConfigSchema: Schema<OutputDataConfig> = s.object<OutputDataConfig>(
  {
    s3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
