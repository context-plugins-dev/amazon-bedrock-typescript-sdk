import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enforcement mode of the deleted policy. */
export const EnforcementModeDeletePolicyResponse = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModeDeletePolicyResponse =
  | (typeof EnforcementModeDeletePolicyResponse)[keyof typeof EnforcementModeDeletePolicyResponse]
  | (string & {});

export const enforcementModeDeletePolicyResponseSchema: EnumSchema<EnforcementModeDeletePolicyResponse> =
  s.enumOf<EnforcementModeDeletePolicyResponse>(EnforcementModeDeletePolicyResponse);
