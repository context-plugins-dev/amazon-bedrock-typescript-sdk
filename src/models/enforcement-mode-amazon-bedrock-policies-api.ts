import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enforcement mode of the created policy. */
export const EnforcementModeAmazonBedrockPoliciesApi = {
  Active: "ACTIVE",
  LogOnly: "LOG_ONLY",
} as const;
export type EnforcementModeAmazonBedrockPoliciesApi =
  | (typeof EnforcementModeAmazonBedrockPoliciesApi)[keyof typeof EnforcementModeAmazonBedrockPoliciesApi]
  | (string & {});

export const enforcementModeAmazonBedrockPoliciesApiSchema: EnumSchema<EnforcementModeAmazonBedrockPoliciesApi> =
  s.enumOf<EnforcementModeAmazonBedrockPoliciesApi>(EnforcementModeAmazonBedrockPoliciesApi);
