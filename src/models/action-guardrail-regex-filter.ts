import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The region filter action. */
export const ActionGuardrailRegexFilter = {
  Anonymized: "ANONYMIZED",
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionGuardrailRegexFilter =
  | (typeof ActionGuardrailRegexFilter)[keyof typeof ActionGuardrailRegexFilter]
  | (string & {});

export const actionGuardrailRegexFilterSchema: EnumSchema<ActionGuardrailRegexFilter> =
  s.enumOf<ActionGuardrailRegexFilter>(ActionGuardrailRegexFilter);
