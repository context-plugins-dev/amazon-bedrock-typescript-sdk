import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceSchema,
  type CapacityReservationPreference,
} from "./capacity-reservation-preference.js";
import {
  capacityReservationTargetSchema,
  type CapacityReservationTarget,
} from "./capacity-reservation-target.js";

export type CapacityReservationSpecification = {
  /** The Capacity Reservation preference for the instances. */
  capacityReservationPreference?: CapacityReservationPreference;
  capacityReservationTarget?: CapacityReservationTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationSpecificationSchema: Schema<CapacityReservationSpecification> =
  s.object<CapacityReservationSpecification>(
    {
      capacityReservationPreference: s.optional(s.lazy(() => capacityReservationPreferenceSchema)),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetSchema)),
    },
    { additionalProperties: s.json() },
  );
