import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken in the response from the guardrail. */
export const ActionApplyGuardrailResponse = {
  None: "NONE",
  GuardrailIntervened: "GUARDRAIL_INTERVENED",
} as const;
export type ActionApplyGuardrailResponse =
  | (typeof ActionApplyGuardrailResponse)[keyof typeof ActionApplyGuardrailResponse]
  | (string & {});

export const actionApplyGuardrailResponseSchema: EnumSchema<ActionApplyGuardrailResponse> =
  s.enumOf<ActionApplyGuardrailResponse>(ActionApplyGuardrailResponse);
