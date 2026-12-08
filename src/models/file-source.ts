import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byteContentFileSchema, type ByteContentFile } from "./byte-content-file.js";
import { s3ObjectFileSchema, type S3ObjectFile } from "./s3-object-file.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type FileSource = {
  /** The source type of the files to attach. */
  sourceType: SourceType;
  s3Location?: S3ObjectFile;
  byteContent?: ByteContentFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSourceSchema: Schema<FileSource> = s.object<FileSource>(
  {
    sourceType: sourceTypeSchema,
    s3Location: s.optional(s.lazy(() => s3ObjectFileSchema)),
    byteContent: s.optional(s.lazy(() => byteContentFileSchema)),
  },
  { additionalProperties: s.json() },
);
