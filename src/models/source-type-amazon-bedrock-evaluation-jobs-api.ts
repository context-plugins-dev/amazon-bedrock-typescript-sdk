import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source type of the external source wrapper object. */
export const SourceTypeAmazonBedrockEvaluationJobsApi = {
  S3: "S3",
  ByteContent: "BYTE_CONTENT",
} as const;
export type SourceTypeAmazonBedrockEvaluationJobsApi =
  | (typeof SourceTypeAmazonBedrockEvaluationJobsApi)[keyof typeof SourceTypeAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const sourceTypeAmazonBedrockEvaluationJobsApiSchema: EnumSchema<SourceTypeAmazonBedrockEvaluationJobsApi> =
  s.enumOf<SourceTypeAmazonBedrockEvaluationJobsApi>(SourceTypeAmazonBedrockEvaluationJobsApi);
