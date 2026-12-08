import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to include or exclude the table during query generation. If you specify
 * EXCLUDE, the table will be ignored. If you specify INCLUDE, all other tables will be ignored.
 */
export const Inclusion = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type Inclusion = (typeof Inclusion)[keyof typeof Inclusion] | (string & {});

export const inclusionSchema: EnumSchema<Inclusion> = s.enumOf<Inclusion>(Inclusion);
