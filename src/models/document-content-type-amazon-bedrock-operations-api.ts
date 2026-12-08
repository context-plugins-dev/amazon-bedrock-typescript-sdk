import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The MIME type of the document (e.g., application/pdf, text/plain). */
export const DocumentContentTypeAmazonBedrockOperationsApi = {
  Pdf: "pdf",
  Txt: "txt",
} as const;
export type DocumentContentTypeAmazonBedrockOperationsApi =
  | (typeof DocumentContentTypeAmazonBedrockOperationsApi)[keyof typeof DocumentContentTypeAmazonBedrockOperationsApi]
  | (string & {});

export const documentContentTypeAmazonBedrockOperationsApiSchema: EnumSchema<DocumentContentTypeAmazonBedrockOperationsApi> =
  s.enumOf<DocumentContentTypeAmazonBedrockOperationsApi>(DocumentContentTypeAmazonBedrockOperationsApi);
