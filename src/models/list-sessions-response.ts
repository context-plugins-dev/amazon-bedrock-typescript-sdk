import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSummarySchema, type SessionSummary } from "./session-summary.js";

export type ListSessionsResponse = {
  /** A list of summaries for each session in your Amazon Web Services account. */
  sessionSummaries: SessionSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsResponseSchema: Schema<ListSessionsResponse> = s.object<ListSessionsResponse>(
  {
    sessionSummaries: s.array(s.lazy(() => sessionSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
