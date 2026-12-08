import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of inline content to define. */
export const TypeAmazonBedrockDocumentsApi = {
  Byte: "BYTE",
  Text: "TEXT",
} as const;
export type TypeAmazonBedrockDocumentsApi =
  | (typeof TypeAmazonBedrockDocumentsApi)[keyof typeof TypeAmazonBedrockDocumentsApi]
  | (string & {});

export const typeAmazonBedrockDocumentsApiSchema: EnumSchema<TypeAmazonBedrockDocumentsApi> =
  s.enumOf<TypeAmazonBedrockDocumentsApi>(TypeAmazonBedrockDocumentsApi);
