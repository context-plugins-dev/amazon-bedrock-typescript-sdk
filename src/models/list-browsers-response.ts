import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserSummarySchema, type BrowserSummary } from "./browser-summary.js";

export type ListBrowsersResponse = {
  /** The list of browser summaries. */
  browserSummaries: BrowserSummary[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBrowsersResponseSchema: Schema<ListBrowsersResponse> = s.object<ListBrowsersResponse>(
  {
    browserSummaries: s.array(s.lazy(() => browserSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
