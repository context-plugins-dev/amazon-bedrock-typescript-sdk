import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when harmful content is detected in the input. Supported values include: BLOCK
 * – Block the content and replace it with blocked messaging. NONE – Take no action but return
 * detection information in the trace response.
 */
export const InputActionGuardrailRegex = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type InputActionGuardrailRegex =
  | (typeof InputActionGuardrailRegex)[keyof typeof InputActionGuardrailRegex]
  | (string & {});

export const inputActionGuardrailRegexSchema: EnumSchema<InputActionGuardrailRegex> =
  s.enumOf<InputActionGuardrailRegex>(InputActionGuardrailRegex);
