import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output format for the content. You can specify one of the following values: RAW Returns the
 * original document, or the selected image if you specify mediaId. EXTRACTED Returns parsed
 * document text as JSON. If you omit this parameter, the default is RAW. You can't use EXTRACTED
 * with mediaId.
 */
export const OutputFormatAmazonBedrockOperationsApi = {
  Raw: "RAW",
  Extracted: "EXTRACTED",
} as const;
export type OutputFormatAmazonBedrockOperationsApi =
  | (typeof OutputFormatAmazonBedrockOperationsApi)[keyof typeof OutputFormatAmazonBedrockOperationsApi]
  | (string & {});

export const outputFormatAmazonBedrockOperationsApiSchema: EnumSchema<OutputFormatAmazonBedrockOperationsApi> =
  s.enumOf<OutputFormatAmazonBedrockOperationsApi>(OutputFormatAmazonBedrockOperationsApi);
