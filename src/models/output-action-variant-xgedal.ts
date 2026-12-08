import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action to take when harmful content is detected in the output. Supported values
 * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
 * but return detection information in the trace response.
 */
export const OutputActionVariantXgedal = {
  Block: "BLOCK",
  None: "NONE",
} as const;
export type OutputActionVariantXgedal =
  | (typeof OutputActionVariantXgedal)[keyof typeof OutputActionVariantXgedal]
  | (string & {});

export const outputActionVariantXgedalSchema: EnumSchema<OutputActionVariantXgedal> =
  s.enumOf<OutputActionVariantXgedal>(OutputActionVariantXgedal);
