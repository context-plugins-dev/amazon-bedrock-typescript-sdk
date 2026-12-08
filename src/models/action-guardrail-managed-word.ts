import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action for the managed word. */
export const ActionGuardrailManagedWord = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionGuardrailManagedWord =
  | (typeof ActionGuardrailManagedWord)[keyof typeof ActionGuardrailManagedWord]
  | (string & {});

export const actionGuardrailManagedWordSchema: EnumSchema<ActionGuardrailManagedWord> =
  s.enumOf<ActionGuardrailManagedWord>(ActionGuardrailManagedWord);
