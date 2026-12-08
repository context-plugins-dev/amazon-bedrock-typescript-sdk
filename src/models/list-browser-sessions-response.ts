import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserSessionSummarySchema, type BrowserSessionSummary } from "./browser-session-summary.js";

export type ListBrowserSessionsResponse = {
  /** The list of browser sessions that match the specified criteria. */
  items: BrowserSessionSummary[];
  /**
   * The token to use in a subsequent ListBrowserSessions request to get the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBrowserSessionsResponseSchema: Schema<ListBrowserSessionsResponse> =
  s.object<ListBrowserSessionsResponse>(
    {
      items: s.array(s.lazy(() => browserSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
