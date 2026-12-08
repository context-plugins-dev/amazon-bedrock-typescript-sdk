import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether you want the circuit breaker turned on. To turn it off, set this value to
 * DISABLED. The default is ENABLED.
 */
export const ModeAmazonBedrockRulesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ModeAmazonBedrockRulesApi =
  | (typeof ModeAmazonBedrockRulesApi)[keyof typeof ModeAmazonBedrockRulesApi]
  | (string & {});

export const modeAmazonBedrockRulesApiSchema: EnumSchema<ModeAmazonBedrockRulesApi> =
  s.enumOf<ModeAmazonBedrockRulesApi>(ModeAmazonBedrockRulesApi);
