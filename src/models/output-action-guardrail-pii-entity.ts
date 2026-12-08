import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when harmful content is detected in the output. Supported values include:
 * BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the content and
 * replace it with identifier tags. NONE – Take no action but return detection information in the
 * trace response.
 */
export const OutputActionGuardrailPiiEntity = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type OutputActionGuardrailPiiEntity =
  | (typeof OutputActionGuardrailPiiEntity)[keyof typeof OutputActionGuardrailPiiEntity]
  | (string & {});

export const outputActionGuardrailPiiEntitySchema: EnumSchema<OutputActionGuardrailPiiEntity> =
  s.enumOf<OutputActionGuardrailPiiEntity>(OutputActionGuardrailPiiEntity);
