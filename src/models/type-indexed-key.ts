import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the indexed key. */
export const TypeIndexedKey = {
  String: "STRING",
  Stringlist: "STRINGLIST",
  Number: "NUMBER",
} as const;
export type TypeIndexedKey = (typeof TypeIndexedKey)[keyof typeof TypeIndexedKey] | (string & {});

export const typeIndexedKeySchema: EnumSchema<TypeIndexedKey> = s.enumOf<TypeIndexedKey>(TypeIndexedKey);
