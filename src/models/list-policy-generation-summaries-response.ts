import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGenerationSummarySchema, type PolicyGenerationSummary } from "./policy-generation-summary.js";

export type ListPolicyGenerationSummariesResponse = {
  /**
   * An array of policy generation summary objects that match the specified criteria. Each summary
   * contains resource identifiers, status, timestamps, and findings without customer-encrypted
   * content.
   */
  policyGenerations: PolicyGenerationSummary[];
  /**
   * A pagination token that can be used in subsequent ListPolicyGenerationSummaries calls to
   * retrieve additional results. This token is only present when there are more results available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyGenerationSummariesResponseSchema: Schema<ListPolicyGenerationSummariesResponse> =
  s.object<ListPolicyGenerationSummariesResponse>(
    {
      policyGenerations: s.array(s.lazy(() => policyGenerationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
