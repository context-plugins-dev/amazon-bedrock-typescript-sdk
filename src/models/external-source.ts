import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byteContentDocSchema, type ByteContentDoc } from "./byte-content-doc.js";
import { s3ObjectDocSchema, type S3ObjectDoc } from "./s3-object-doc.js";
import {
  sourceTypeAmazonBedrockEvaluationJobsApiSchema,
  type SourceTypeAmazonBedrockEvaluationJobsApi,
} from "./source-type-amazon-bedrock-evaluation-jobs-api.js";

export type ExternalSource = {
  /** The source type of the external source wrapper object. */
  sourceType: SourceTypeAmazonBedrockEvaluationJobsApi;
  s3Location?: S3ObjectDoc;
  byteContent?: ByteContentDoc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalSourceSchema: Schema<ExternalSource> = s.object<ExternalSource>(
  {
    sourceType: sourceTypeAmazonBedrockEvaluationJobsApiSchema,
    s3Location: s.optional(s.lazy(() => s3ObjectDocSchema)),
    byteContent: s.optional(s.lazy(() => byteContentDocSchema)),
  },
  { additionalProperties: s.json() },
);
