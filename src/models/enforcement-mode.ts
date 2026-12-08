import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current enforcement mode of the policy. */
export const EnforcementMode = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementMode = (typeof EnforcementMode)[keyof typeof EnforcementMode] | (string & {});

export const enforcementModeSchema: EnumSchema<EnforcementMode> = s.enumOf<EnforcementMode>(EnforcementMode);
