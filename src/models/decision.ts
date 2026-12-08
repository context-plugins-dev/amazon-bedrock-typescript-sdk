import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The decision applied to the hook event. This field is present only for blocking Lambda targets.
 */
export const Decision = {
  Allow: "allow",
  Deny: "deny",
} as const;
export type Decision = (typeof Decision)[keyof typeof Decision] | (string & {});

export const decisionSchema: EnumSchema<Decision> = s.enumOf<Decision>(Decision);
