import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The enforcement mode for the policy. Run this policy in LOG_ONLY mode to collect data on how it
 * affects your application. Once you are satisfied with the data gathered, switch the policy to
 * ACTIVE. If you omit this field, the policy's existing enforcement mode is unchanged.
 */
export const EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy =
  | (typeof EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy)[keyof typeof EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy]
  | (string & {});

export const enforcementModePolicyEnginesPoliciesRequestUpdatePolicySchema: EnumSchema<EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy> =
  s.enumOf<EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy>(
    EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy,
  );
