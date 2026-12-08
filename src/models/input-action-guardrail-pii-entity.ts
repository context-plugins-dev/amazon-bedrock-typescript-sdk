import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when harmful content is detected in the input. Supported values include: BLOCK
 * – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the content and
 * replace it with identifier tags. NONE – Take no action but return detection information in the
 * trace response.
 */
export const InputActionGuardrailPiiEntity = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type InputActionGuardrailPiiEntity =
  | (typeof InputActionGuardrailPiiEntity)[keyof typeof InputActionGuardrailPiiEntity]
  | (string & {});

export const inputActionGuardrailPiiEntitySchema: EnumSchema<InputActionGuardrailPiiEntity> =
  s.enumOf<InputActionGuardrailPiiEntity>(InputActionGuardrailPiiEntity);
