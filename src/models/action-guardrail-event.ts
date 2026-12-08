import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail action. */
export const ActionGuardrailEvent = {
  Intervened: "INTERVENED",
  None: "NONE",
} as const;
export type ActionGuardrailEvent =
  | (typeof ActionGuardrailEvent)[keyof typeof ActionGuardrailEvent]
  | (string & {});

export const actionGuardrailEventSchema: EnumSchema<ActionGuardrailEvent> =
  s.enumOf<ActionGuardrailEvent>(ActionGuardrailEvent);
