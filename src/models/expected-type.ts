import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The expected data type for the node input. */
export const ExpectedType = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type ExpectedType = (typeof ExpectedType)[keyof typeof ExpectedType] | (string & {});

export const expectedTypeSchema: EnumSchema<ExpectedType> = s.enumOf<ExpectedType>(ExpectedType);
