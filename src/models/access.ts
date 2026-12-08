import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether to allow or deny access. */
export const Access = {
  Allow: "ALLOW",
  Deny: "DENY",
} as const;
export type Access = (typeof Access)[keyof typeof Access] | (string & {});

export const accessSchema: EnumSchema<Access> = s.enumOf<Access>(Access);
