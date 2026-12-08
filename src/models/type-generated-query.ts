import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of transformed query. */
export const TypeGeneratedQuery = {
  RedshiftSql: "REDSHIFT_SQL",
} as const;
export type TypeGeneratedQuery = (typeof TypeGeneratedQuery)[keyof typeof TypeGeneratedQuery] | (string & {});

export const typeGeneratedQuerySchema: EnumSchema<TypeGeneratedQuery> =
  s.enumOf<TypeGeneratedQuery>(TypeGeneratedQuery);
