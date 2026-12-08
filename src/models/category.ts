import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the input field. */
export const Category = {
  LoopCondition: "LoopCondition",
  ReturnValueToLoopStart: "ReturnValueToLoopStart",
  ExitLoop: "ExitLoop",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
