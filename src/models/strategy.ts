import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The truncation strategy to use. */
export const Strategy = {
  SlidingWindow: "sliding_window",
  Summarization: "summarization",
  None: "none",
} as const;
export type Strategy = (typeof Strategy)[keyof typeof Strategy] | (string & {});

export const strategySchema: EnumSchema<Strategy> = s.enumOf<Strategy>(Strategy);
