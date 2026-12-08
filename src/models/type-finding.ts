import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type or category of the finding. This classifies the finding as an error, warning,
 * recommendation, or informational message to help users understand the severity and nature of the
 * issue.
 */
export const TypeFinding = {
  Valid: "VALID",
  Invalid: "INVALID",
  NotTranslatable: "NOT_TRANSLATABLE",
  AllowAll: "ALLOW_ALL",
  AllowNone: "ALLOW_NONE",
  DenyAll: "DENY_ALL",
  DenyNone: "DENY_NONE",
} as const;
export type TypeFinding = (typeof TypeFinding)[keyof typeof TypeFinding] | (string & {});

export const typeFindingSchema: EnumSchema<TypeFinding> = s.enumOf<TypeFinding>(TypeFinding);
