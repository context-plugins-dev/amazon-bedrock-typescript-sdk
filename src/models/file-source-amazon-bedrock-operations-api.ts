import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byteContentFileSchema, type ByteContentFile } from "./byte-content-file.js";
import { s3ObjectFileSchema, type S3ObjectFile } from "./s3-object-file.js";
import { sourceTypeFileSourceSchema, type SourceTypeFileSource } from "./source-type-file-source.js";

export type FileSourceAmazonBedrockOperationsApi = {
  /** The source type of the files to attach. */
  sourceType: SourceTypeFileSource;
  s3Location?: S3ObjectFile;
  byteContent?: ByteContentFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSourceAmazonBedrockOperationsApiSchema: Schema<FileSourceAmazonBedrockOperationsApi> =
  s.object<FileSourceAmazonBedrockOperationsApi>(
    {
      sourceType: sourceTypeFileSourceSchema,
      s3Location: s.optional(s.lazy(() => s3ObjectFileSchema)),
      byteContent: s.optional(s.lazy(() => byteContentFileSchema)),
    },
    { additionalProperties: s.json() },
  );
