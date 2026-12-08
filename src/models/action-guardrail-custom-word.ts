import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action for the custom word. */
export const ActionGuardrailCustomWord = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionGuardrailCustomWord =
  | (typeof ActionGuardrailCustomWord)[keyof typeof ActionGuardrailCustomWord]
  | (string & {});

export const actionGuardrailCustomWordSchema: EnumSchema<ActionGuardrailCustomWord> =
  s.enumOf<ActionGuardrailCustomWord>(ActionGuardrailCustomWord);
