import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the parameter. */
export const TypeParameterDetail = {
  String: "string",
  Number: "number",
  Integer: "integer",
  Boolean: "boolean",
  Array: "array",
} as const;
export type TypeParameterDetail =
  | (typeof TypeParameterDetail)[keyof typeof TypeParameterDetail]
  | (string & {});

export const typeParameterDetailSchema: EnumSchema<TypeParameterDetail> =
  s.enumOf<TypeParameterDetail>(TypeParameterDetail);
