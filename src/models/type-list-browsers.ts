import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListBrowsers = {
  System: "SYSTEM",
  Custom: "CUSTOM",
} as const;
export type TypeListBrowsers = (typeof TypeListBrowsers)[keyof typeof TypeListBrowsers] | (string & {});

export const typeListBrowsersSchema: EnumSchema<TypeListBrowsers> =
  s.enumOf<TypeListBrowsers>(TypeListBrowsers);
