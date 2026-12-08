import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The enforcement mode for the policy. Run this policy in LOG_ONLY mode to collect data on how it
 * affects your application. Once you are satisfied with the data gathered, switch the policy to
 * ACTIVE. Defaults to ACTIVE.
 */
export const EnforcementModePolicyEnginesPoliciesRequest = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModePolicyEnginesPoliciesRequest =
  | (typeof EnforcementModePolicyEnginesPoliciesRequest)[keyof typeof EnforcementModePolicyEnginesPoliciesRequest]
  | (string & {});

export const enforcementModePolicyEnginesPoliciesRequestSchema: EnumSchema<EnforcementModePolicyEnginesPoliciesRequest> =
  s.enumOf<EnforcementModePolicyEnginesPoliciesRequest>(EnforcementModePolicyEnginesPoliciesRequest);
