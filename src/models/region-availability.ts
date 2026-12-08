import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Region availability. */
export const RegionAvailability = {
  Available: "AVAILABLE",
  NotAvailable: "NOT_AVAILABLE",
} as const;
export type RegionAvailability = (typeof RegionAvailability)[keyof typeof RegionAvailability] | (string & {});

export const regionAvailabilitySchema: EnumSchema<RegionAvailability> =
  s.enumOf<RegionAvailability>(RegionAvailability);
