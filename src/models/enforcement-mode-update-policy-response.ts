import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current enforcement mode of the updated policy. */
export const EnforcementModeUpdatePolicyResponse = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModeUpdatePolicyResponse =
  | (typeof EnforcementModeUpdatePolicyResponse)[keyof typeof EnforcementModeUpdatePolicyResponse]
  | (string & {});

export const enforcementModeUpdatePolicyResponseSchema: EnumSchema<EnforcementModeUpdatePolicyResponse> =
  s.enumOf<EnforcementModeUpdatePolicyResponse>(EnforcementModeUpdatePolicyResponse);
