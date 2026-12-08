import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mouse button to use. Defaults to LEFT. */
export const Button = {
  Left: "LEFT",
  Right: "RIGHT",
  Middle: "MIDDLE",
} as const;
export type Button = (typeof Button)[keyof typeof Button] | (string & {});

export const buttonSchema: EnumSchema<Button> = s.enumOf<Button>(Button);
