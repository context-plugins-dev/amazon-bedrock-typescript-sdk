import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Configure guardrail action when the PII entity is detected. */
export const ActionGuardrailPiiEntityConfig = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type ActionGuardrailPiiEntityConfig =
  | (typeof ActionGuardrailPiiEntityConfig)[keyof typeof ActionGuardrailPiiEntityConfig]
  | (string & {});

export const actionGuardrailPiiEntityConfigSchema: EnumSchema<ActionGuardrailPiiEntityConfig> =
  s.enumOf<ActionGuardrailPiiEntityConfig>(ActionGuardrailPiiEntityConfig);
