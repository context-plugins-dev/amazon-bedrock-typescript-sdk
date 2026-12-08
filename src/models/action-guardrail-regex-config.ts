import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail action to configure when matching regular expression is detected. */
export const ActionGuardrailRegexConfig = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type ActionGuardrailRegexConfig =
  | (typeof ActionGuardrailRegexConfig)[keyof typeof ActionGuardrailRegexConfig]
  | (string & {});

export const actionGuardrailRegexConfigSchema: EnumSchema<ActionGuardrailRegexConfig> =
  s.enumOf<ActionGuardrailRegexConfig>(ActionGuardrailRegexConfig);
