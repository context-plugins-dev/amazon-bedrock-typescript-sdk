import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** To use a latency-optimized version of the model, set to optimized. */
export const Latency = {
  Standard: "standard",
  Optimized: "optimized",
} as const;
export type Latency = (typeof Latency)[keyof typeof Latency] | (string & {});

export const latencySchema: EnumSchema<Latency> = s.enumOf<Latency>(Latency);
