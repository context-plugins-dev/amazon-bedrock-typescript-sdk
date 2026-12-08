import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserProfileSummarySchema, type BrowserProfileSummary } from "./browser-profile-summary.js";

export type ListBrowserProfilesResponse = {
  /** The list of browser profile summaries. */
  profileSummaries: BrowserProfileSummary[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBrowserProfilesResponseSchema: Schema<ListBrowserProfilesResponse> =
  s.object<ListBrowserProfilesResponse>(
    {
      profileSummaries: s.array(s.lazy(() => browserProfileSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
