import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asyncInvokeSummarySchema, type AsyncInvokeSummary } from "./async-invoke-summary.js";

export type ListAsyncInvokesResponse = {
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** A list of invocation summaries. */
  asyncInvokeSummaries?: AsyncInvokeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAsyncInvokesResponseSchema: Schema<ListAsyncInvokesResponse> =
  s.object<ListAsyncInvokesResponse>(
    {
      nextToken: s.optional(s.string()),
      asyncInvokeSummaries: s.optional(s.array(s.lazy(() => asyncInvokeSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
