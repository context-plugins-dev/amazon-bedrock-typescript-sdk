import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ObjectDoc = {
  /** The S3 URI location for the wrapper object of the document. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectDocSchema: Schema<S3ObjectDoc> = s.object<S3ObjectDoc>(
  {
    uri: s.string(),
  },
  { additionalProperties: s.json() },
);
