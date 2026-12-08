import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when harmful content is detected in the output. Supported values include:
 * BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action but return
 * detection information in the trace response.
 */
export const OutputAction = {
  Block: "BLOCK",
  None: "NONE",
} as const;
export type OutputAction = (typeof OutputAction)[keyof typeof OutputAction] | (string & {});

export const outputActionSchema: EnumSchema<OutputAction> = s.enumOf<OutputAction>(OutputAction);
