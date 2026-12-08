import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webSearchFiltersSchema, type WebSearchFilters } from "./web-search-filters.js";

export type WebSearchInvokeRequest = {
  /** The text to search for. */
  searchQuery: string;
  /** The maximum number of results to return. Defaults to 25. */
  maxResults?: number;
  filters?: WebSearchFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSearchInvokeRequestSchema: Schema<WebSearchInvokeRequest> = s.object<WebSearchInvokeRequest>(
  {
    searchQuery: s.string(),
    maxResults: s.optional(s.int()),
    filters: s.optional(s.lazy(() => webSearchFiltersSchema)),
  },
  { additionalProperties: s.json() },
);
