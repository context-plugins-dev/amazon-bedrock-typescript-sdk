import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Mode for redacting detected PII */
export const RedactionMaskMode = {
  Pii: "PII",
  EntityType: "ENTITY_TYPE",
} as const;
export type RedactionMaskMode = (typeof RedactionMaskMode)[keyof typeof RedactionMaskMode] | (string & {});

export const redactionMaskModeSchema: EnumSchema<RedactionMaskMode> =
  s.enumOf<RedactionMaskMode>(RedactionMaskMode);
