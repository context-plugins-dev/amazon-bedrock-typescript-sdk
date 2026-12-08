import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Entitlement availability. */
export const EntitlementAvailability = {
  Available: "AVAILABLE",
  NotAvailable: "NOT_AVAILABLE",
} as const;
export type EntitlementAvailability =
  | (typeof EntitlementAvailability)[keyof typeof EntitlementAvailability]
  | (string & {});

export const entitlementAvailabilitySchema: EnumSchema<EntitlementAvailability> =
  s.enumOf<EntitlementAvailability>(EntitlementAvailability);
