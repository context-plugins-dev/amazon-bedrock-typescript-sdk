import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestMetadataBaseFilters = {
  /** Include results where the key equals the value. */
  equals?: Record<string, string>;
  /** Include results where the key does not equal the value. */
  notEquals?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestMetadataBaseFiltersSchema: Schema<RequestMetadataBaseFilters> =
  s.object<RequestMetadataBaseFilters>(
    {
      equals: s.optional(s.record(s.string(), s.string())),
      notEquals: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
