import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyEngineSummarySchema, type PolicyEngineSummary } from "./policy-engine-summary.js";

export type ListPolicyEngineSummariesResponse = {
  /**
   * An array of policy engine summary objects that exist in the account. Each summary contains
   * resource identifiers, status, and timestamps without customer-encrypted content.
   */
  policyEngines: PolicyEngineSummary[];
  /**
   * A pagination token that can be used in subsequent ListPolicyEngineSummaries calls to retrieve
   * additional results. This token is only present when there are more results available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyEngineSummariesResponseSchema: Schema<ListPolicyEngineSummariesResponse> =
  s.object<ListPolicyEngineSummariesResponse>(
    {
      policyEngines: s.array(s.lazy(() => policyEngineSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
