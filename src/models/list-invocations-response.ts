import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationSummarySchema, type InvocationSummary } from "./invocation-summary.js";

export type ListInvocationsResponse = {
  /** A list of invocation summaries associated with the session. */
  invocationSummaries: InvocationSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvocationsResponseSchema: Schema<ListInvocationsResponse> =
  s.object<ListInvocationsResponse>(
    {
      invocationSummaries: s.array(s.lazy(() => invocationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
