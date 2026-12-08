import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The PII entity filter action. */
export const ActionGuardrailPiiEntityFilter = {
  Anonymized: "ANONYMIZED",
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionGuardrailPiiEntityFilter =
  | (typeof ActionGuardrailPiiEntityFilter)[keyof typeof ActionGuardrailPiiEntityFilter]
  | (string & {});

export const actionGuardrailPiiEntityFilterSchema: EnumSchema<ActionGuardrailPiiEntityFilter> =
  s.enumOf<ActionGuardrailPiiEntityFilter>(ActionGuardrailPiiEntityFilter);
