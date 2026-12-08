import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySummarySchema, type PolicySummary } from "./policy-summary.js";

export type ListPolicySummariesResponse = {
  /**
   * An array of policy summary objects that match the specified criteria. Each summary contains
   * resource identifiers, status, and timestamps without customer-encrypted content.
   */
  policies: PolicySummary[];
  /**
   * A pagination token that can be used in subsequent ListPolicySummaries calls to retrieve
   * additional results. This token is only present when there are more results available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicySummariesResponseSchema: Schema<ListPolicySummariesResponse> =
  s.object<ListPolicySummariesResponse>(
    {
      policies: s.array(s.lazy(() => policySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
