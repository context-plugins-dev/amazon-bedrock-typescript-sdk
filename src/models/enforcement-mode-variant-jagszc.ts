import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current enforcement mode of the policy. */
export const EnforcementModeVariantJagszc = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModeVariantJagszc =
  | (typeof EnforcementModeVariantJagszc)[keyof typeof EnforcementModeVariantJagszc]
  | (string & {});

export const enforcementModeVariantJagszcSchema: EnumSchema<EnforcementModeVariantJagszc> =
  s.enumOf<EnforcementModeVariantJagszc>(EnforcementModeVariantJagszc);
