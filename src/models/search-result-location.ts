import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchResultLocation = {
  /** The index of the search result content block where the cited content is found. */
  searchResultIndex?: number;
  /** The starting position in the content array where the cited content begins. */
  start?: number;
  /** The ending position in the content array where the cited content ends. */
  end?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultLocationSchema: Schema<SearchResultLocation> = s.object<SearchResultLocation>(
  {
    searchResultIndex: s.optional(s.int()),
    start: s.optional(s.int()),
    end: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
