import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to include or exclude the column during query generation. If you specify
 * EXCLUDE, the column will be ignored. If you specify INCLUDE, all other columns in the table will
 * be ignored.
 */
export const InclusionQueryGenerationColumn = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type InclusionQueryGenerationColumn =
  | (typeof InclusionQueryGenerationColumn)[keyof typeof InclusionQueryGenerationColumn]
  | (string & {});

export const inclusionQueryGenerationColumnSchema: EnumSchema<InclusionQueryGenerationColumn> =
  s.enumOf<InclusionQueryGenerationColumn>(InclusionQueryGenerationColumn);
