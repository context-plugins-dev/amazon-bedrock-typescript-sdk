import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlineExamplesSourceSchema, type InlineExamplesSource } from "./inline-examples-source.js";
import { s3SourceSchema, type S3Source } from "./s3-source.js";

/** Exactly one member is set. */
export type DataSourceType = {
  inlineExamples?: InlineExamplesSource;
  s3Source?: S3Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceTypeSchema: Schema<DataSourceType> = s.object<DataSourceType>(
  {
    inlineExamples: s.optional(s.lazy(() => inlineExamplesSourceSchema)),
    s3Source: s.optional(s.lazy(() => s3SourceSchema)),
  },
  { additionalProperties: s.json() },
);
