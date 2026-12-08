import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyEngineSchema, type PolicyEngine } from "./policy-engine.js";

export type ListPolicyEnginesResponse = {
  /**
   * An array of policy engine objects that exist in the account. Each policy engine object contains
   * the engine metadata, status, and key identifiers for further operations.
   */
  policyEngines: PolicyEngine[];
  /**
   * A pagination token that can be used in subsequent ListPolicyEngines calls to retrieve
   * additional results. This token is only present when there are more results available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyEnginesResponseSchema: Schema<ListPolicyEnginesResponse> =
  s.object<ListPolicyEnginesResponse>(
    {
      policyEngines: s.array(s.lazy(() => policyEngineSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
