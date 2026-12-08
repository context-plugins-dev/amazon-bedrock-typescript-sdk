import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataAttributeValueSchema, type MetadataAttributeValue } from "./metadata-attribute-value.js";

export type MetadataAttribute = {
  /** The key of the metadata attribute. */
  key: string;
  value: MetadataAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataAttributeSchema: Schema<MetadataAttribute> = s.object<MetadataAttribute>(
  {
    key: s.string(),
    value: metadataAttributeValueSchema,
  },
  { additionalProperties: s.json() },
);
