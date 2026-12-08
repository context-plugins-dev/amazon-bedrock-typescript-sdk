import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationStepSummarySchema, type InvocationStepSummary } from "./invocation-step-summary.js";

export type ListInvocationStepsResponse = {
  /**
   * A list of summaries for each invocation step associated with a session and if you specified it,
   * an invocation within the session.
   */
  invocationStepSummaries: InvocationStepSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvocationStepsResponseSchema: Schema<ListInvocationStepsResponse> =
  s.object<ListInvocationStepsResponse>(
    {
      invocationStepSummaries: s.array(s.lazy(() => invocationStepSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
