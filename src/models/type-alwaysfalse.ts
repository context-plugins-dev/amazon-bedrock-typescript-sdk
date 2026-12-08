import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the detected logical issue, such as statements that are always true or always
 * false.
 */
export const TypeAlwaysfalse = {
  AlwaysFalse: "ALWAYS_FALSE",
  AlwaysTrue: "ALWAYS_TRUE",
} as const;
export type TypeAlwaysfalse = (typeof TypeAlwaysfalse)[keyof typeof TypeAlwaysfalse] | (string & {});

export const typeAlwaysfalseSchema: EnumSchema<TypeAlwaysfalse> = s.enumOf<TypeAlwaysfalse>(TypeAlwaysfalse);
