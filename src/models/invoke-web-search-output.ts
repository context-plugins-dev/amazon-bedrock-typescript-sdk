import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webSearchResultSchema, type WebSearchResult } from "./web-search-result.js";

export type InvokeWebSearchOutput = {
  /** The search results, in ranked order. */
  results: WebSearchResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeWebSearchOutputSchema: Schema<InvokeWebSearchOutput> = s.object<InvokeWebSearchOutput>(
  {
    results: s.array(s.lazy(() => webSearchResultSchema)),
  },
  { additionalProperties: s.json() },
);
