import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selective guarding mode for system prompts." */
export const System = {
  Selective: "SELECTIVE",
  Comprehensive: "COMPREHENSIVE",
} as const;
export type System = (typeof System)[keyof typeof System] | (string & {});

export const systemSchema: EnumSchema<System> = s.enumOf<System>(System);
