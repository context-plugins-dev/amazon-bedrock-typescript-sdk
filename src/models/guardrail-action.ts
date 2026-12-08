import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies if there is a guardrail intervention in the response. */
export const GuardrailAction = {
  Intervened: "INTERVENED",
  None: "NONE",
} as const;
export type GuardrailAction = (typeof GuardrailAction)[keyof typeof GuardrailAction] | (string & {});

export const guardrailActionSchema: EnumSchema<GuardrailAction> = s.enumOf<GuardrailAction>(GuardrailAction);
