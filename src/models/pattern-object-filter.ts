import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PatternObjectFilter = {
  /** The supported object type or content type of the data source. */
  objectType: string;
  /**
   * A list of one or more inclusion regular expression patterns to include certain object types
   * that adhere to the pattern. If you specify an inclusion and exclusion filter/pattern and both
   * match a document, the exclusion filter takes precedence and the document isn’t crawled.
   */
  inclusionFilters?: string[];
  /**
   * A list of one or more exclusion regular expression patterns to exclude certain object types
   * that adhere to the pattern. If you specify an inclusion and exclusion filter/pattern and both
   * match a document, the exclusion filter takes precedence and the document isn’t crawled.
   */
  exclusionFilters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const patternObjectFilterSchema: Schema<PatternObjectFilter> = s.object<PatternObjectFilter>(
  {
    objectType: s.string(),
    inclusionFilters: s.optional(s.array(s.string())),
    exclusionFilters: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
