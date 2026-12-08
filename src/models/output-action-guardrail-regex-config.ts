import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action to take when harmful content is detected in the output. Supported values
 * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
 * but return detection information in the trace response.
 */
export const OutputActionGuardrailRegexConfig = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type OutputActionGuardrailRegexConfig =
  | (typeof OutputActionGuardrailRegexConfig)[keyof typeof OutputActionGuardrailRegexConfig]
  | (string & {});

export const outputActionGuardrailRegexConfigSchema: EnumSchema<OutputActionGuardrailRegexConfig> =
  s.enumOf<OutputActionGuardrailRegexConfig>(OutputActionGuardrailRegexConfig);
