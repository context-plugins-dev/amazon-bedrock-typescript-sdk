import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the metadata attribute. */
export const TypeMetadataAttributeValue = {
  Boolean: "BOOLEAN",
  Number: "NUMBER",
  String: "STRING",
  StringList: "STRING_LIST",
} as const;
export type TypeMetadataAttributeValue =
  | (typeof TypeMetadataAttributeValue)[keyof typeof TypeMetadataAttributeValue]
  | (string & {});

export const typeMetadataAttributeValueSchema: EnumSchema<TypeMetadataAttributeValue> =
  s.enumOf<TypeMetadataAttributeValue>(TypeMetadataAttributeValue);
