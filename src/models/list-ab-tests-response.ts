import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abTestSummarySchema, type AbTestSummary } from "./ab-test-summary.js";

export type ListAbTestsResponse = {
  /** The list of A/B test summaries. */
  abTests: AbTestSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAbTestsResponseSchema: Schema<ListAbTestsResponse> = s.object<ListAbTestsResponse>(
  {
    abTests: s.array(s.lazy(() => abTestSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
