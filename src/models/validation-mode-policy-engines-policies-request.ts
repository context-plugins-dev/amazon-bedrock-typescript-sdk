import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The validation mode for the policy update. Determines how Cedar analyzer validation results are
 * handled during policy updates. FAIL_ON_ANY_FINDINGS runs the Cedar analyzer and fails the update
 * if validation issues are detected, ensuring the policy conforms to the Cedar schema and tool
 * context. IGNORE_ALL_FINDINGS runs the Cedar analyzer but allows updates despite validation
 * warnings. Use FAIL_ON_ANY_FINDINGS to ensure policy correctness during updates, especially when
 * modifying policy logic or conditions.
 */
export const ValidationModePolicyEnginesPoliciesRequest = {
  FailOnAnyFindings: "FAIL_ON_ANY_FINDINGS",
  IgnoreAllFindings: "IGNORE_ALL_FINDINGS",
} as const;
export type ValidationModePolicyEnginesPoliciesRequest =
  | (typeof ValidationModePolicyEnginesPoliciesRequest)[keyof typeof ValidationModePolicyEnginesPoliciesRequest]
  | (string & {});

export const validationModePolicyEnginesPoliciesRequestSchema: EnumSchema<ValidationModePolicyEnginesPoliciesRequest> =
  s.enumOf<ValidationModePolicyEnginesPoliciesRequest>(ValidationModePolicyEnginesPoliciesRequest);
