import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DataSource = {
  /** The URI of the Amazon S3 data source. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataSourceSchema: Schema<S3DataSource> = s.object<S3DataSource>(
  {
    s3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
