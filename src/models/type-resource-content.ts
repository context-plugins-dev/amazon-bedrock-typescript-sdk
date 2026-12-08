import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource content. */
export const TypeResourceContent = {
  Text: "text",
  Blob: "blob",
} as const;
export type TypeResourceContent =
  | (typeof TypeResourceContent)[keyof typeof TypeResourceContent]
  | (string & {});

export const typeResourceContentSchema: EnumSchema<TypeResourceContent> =
  s.enumOf<TypeResourceContent>(TypeResourceContent);
