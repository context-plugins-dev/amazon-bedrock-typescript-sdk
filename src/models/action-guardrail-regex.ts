import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken when a match to the regular expression is detected. */
export const ActionGuardrailRegex = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type ActionGuardrailRegex =
  | (typeof ActionGuardrailRegex)[keyof typeof ActionGuardrailRegex]
  | (string & {});

export const actionGuardrailRegexSchema: EnumSchema<ActionGuardrailRegex> =
  s.enumOf<ActionGuardrailRegex>(ActionGuardrailRegex);
