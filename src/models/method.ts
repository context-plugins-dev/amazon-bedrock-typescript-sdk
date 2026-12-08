import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method to expose for the specified path. */
export const Method = {
  Get: "GET",
  Delete: "DELETE",
  Head: "HEAD",
  Options: "OPTIONS",
  Patch: "PATCH",
  Put: "PUT",
  Post: "POST",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
