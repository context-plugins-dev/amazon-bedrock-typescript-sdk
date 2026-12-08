import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The time period for the rate limit. Valid values: second—Measures the rate limit over a
 * one-second window. minute—Measures the rate limit over a one-minute window.
 */
export const Period = {
  Second: "second",
  Minute: "minute",
} as const;
export type Period = (typeof Period)[keyof typeof Period] | (string & {});

export const periodSchema: EnumSchema<Period> = s.enumOf<Period>(Period);
