import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainFilterSchema, type DomainFilter } from "./domain-filter.js";
import { publishedDateFilterSchema, type PublishedDateFilter } from "./published-date-filter.js";

export type WebSearchFilters = {
  domainFilter?: DomainFilter;
  publishedDateFilter?: PublishedDateFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSearchFiltersSchema: Schema<WebSearchFilters> = s.object<WebSearchFilters>(
  {
    domainFilter: s.optional(s.lazy(() => domainFilterSchema)),
    publishedDateFilter: s.optional(s.lazy(() => publishedDateFilterSchema)),
  },
  { additionalProperties: s.json() },
);
