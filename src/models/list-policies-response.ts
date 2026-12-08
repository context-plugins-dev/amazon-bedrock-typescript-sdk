import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type ListPoliciesResponse = {
  /**
   * An array of policy objects that match the specified criteria. Each policy object contains the
   * policy metadata, status, and key identifiers for further operations.
   */
  policies: Policy[];
  /**
   * A pagination token that can be used in subsequent ListPolicies calls to retrieve additional
   * results. This token is only present when there are more results available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPoliciesResponseSchema: Schema<ListPoliciesResponse> = s.object<ListPoliciesResponse>(
  {
    policies: s.array(s.lazy(() => policySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
