import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Capacity Reservation preference for the instances. */
export const CapacityReservationPreference = {
  CapacityReservationsOnly: "capacity-reservations-only",
  Open: "open",
  None: "none",
} as const;
export type CapacityReservationPreference =
  | (typeof CapacityReservationPreference)[keyof typeof CapacityReservationPreference]
  | (string & {});

export const capacityReservationPreferenceSchema: EnumSchema<CapacityReservationPreference> =
  s.enumOf<CapacityReservationPreference>(CapacityReservationPreference);
