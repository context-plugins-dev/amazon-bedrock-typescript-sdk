import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeMetadataAttributeValueSchema,
  type TypeMetadataAttributeValue,
} from "./type-metadata-attribute-value.js";

export type MetadataAttributeValue = {
  /** The type of the metadata attribute. */
  type: TypeMetadataAttributeValue;
  /** The value of the numeric metadata attribute. */
  numberValue?: number;
  /** The value of the Boolean metadata attribute. */
  booleanValue?: boolean;
  /** The value of the string metadata attribute. */
  stringValue?: string;
  /** An array of strings that define the value of the metadata attribute. */
  stringListValue?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataAttributeValueSchema: Schema<MetadataAttributeValue> = s.object<MetadataAttributeValue>(
  {
    type: typeMetadataAttributeValueSchema,
    numberValue: s.optional(s.float64()),
    booleanValue: s.optional(s.boolean()),
    stringValue: s.optional(s.string()),
    stringListValue: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
