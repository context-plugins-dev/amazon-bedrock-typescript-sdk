import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  requestMetadataBaseFiltersSchema,
  type RequestMetadataBaseFilters,
} from "./request-metadata-base-filters.js";

/** Exactly one member is set. */
export type RequestMetadataFilters = {
  /** Include results where the key equals the value. */
  equals?: Record<string, string>;
  /** Include results where the key does not equal the value. */
  notEquals?: Record<string, string>;
  /** Include results where all of the based filters match. */
  andAll?: RequestMetadataBaseFilters[];
  /** Include results where any of the base filters match. */
  orAll?: RequestMetadataBaseFilters[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestMetadataFiltersSchema: Schema<RequestMetadataFilters> = s.object<RequestMetadataFilters>(
  {
    equals: s.optional(s.record(s.string(), s.string())),
    notEquals: s.optional(s.record(s.string(), s.string())),
    andAll: s.optional(s.array(s.lazy(() => requestMetadataBaseFiltersSchema))),
    orAll: s.optional(s.array(s.lazy(() => requestMetadataBaseFiltersSchema))),
  },
  { additionalProperties: s.json() },
);
