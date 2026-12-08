import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultS3Location = {
  /** The S3 URI for the data source location. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultS3LocationSchema: Schema<RetrievalResultS3Location> =
  s.object<RetrievalResultS3Location>(
    {
      uri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
