import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trace action details used with the Guardrail. */
export const ActionGuardrailTrace = {
  Intervened: "INTERVENED",
  None: "NONE",
} as const;
export type ActionGuardrailTrace =
  | (typeof ActionGuardrailTrace)[keyof typeof ActionGuardrailTrace]
  | (string & {});

export const actionGuardrailTraceSchema: EnumSchema<ActionGuardrailTrace> =
  s.enumOf<ActionGuardrailTrace>(ActionGuardrailTrace);
