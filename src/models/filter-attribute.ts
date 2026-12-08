import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterAttribute = {
  /**
   * The name of metadata attribute/field, which must match the name in your data source/document
   * metadata.
   */
  key: string;
  /** The value of the metadata attribute/field. */
  value: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterAttributeSchema: Schema<FilterAttribute> = s.object<FilterAttribute>(
  {
    key: s.string(),
    value: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
