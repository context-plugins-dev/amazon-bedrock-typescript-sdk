import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the data to ingest. */
export const SourceTypeAmazonBedrockDocumentsApi = {
  InLine: "IN_LINE",
  S3Location: "S3_LOCATION",
} as const;
export type SourceTypeAmazonBedrockDocumentsApi =
  | (typeof SourceTypeAmazonBedrockDocumentsApi)[keyof typeof SourceTypeAmazonBedrockDocumentsApi]
  | (string & {});

export const sourceTypeAmazonBedrockDocumentsApiSchema: EnumSchema<SourceTypeAmazonBedrockDocumentsApi> =
  s.enumOf<SourceTypeAmazonBedrockDocumentsApi>(SourceTypeAmazonBedrockDocumentsApi);
