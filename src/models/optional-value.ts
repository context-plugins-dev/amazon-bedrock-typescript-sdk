import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated synchronization type value. */
export const OptionalValue = {
  Url: "URL",
} as const;
export type OptionalValue = (typeof OptionalValue)[keyof typeof OptionalValue] | (string & {});

export const optionalValueSchema: EnumSchema<OptionalValue> = s.enumOf<OptionalValue>(OptionalValue);
