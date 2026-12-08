import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action to take when harmful content is detected in the input. Supported values
 * include: BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the
 * content and replace it with identifier tags. NONE – Take no action but return detection
 * information in the trace response.
 */
export const InputActionGuardrailPiiEntityConfig = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type InputActionGuardrailPiiEntityConfig =
  | (typeof InputActionGuardrailPiiEntityConfig)[keyof typeof InputActionGuardrailPiiEntityConfig]
  | (string & {});

export const inputActionGuardrailPiiEntityConfigSchema: EnumSchema<InputActionGuardrailPiiEntityConfig> =
  s.enumOf<InputActionGuardrailPiiEntityConfig>(InputActionGuardrailPiiEntityConfig);
