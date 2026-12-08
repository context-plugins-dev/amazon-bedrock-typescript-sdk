import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationTarget = {
  /** The ID of the Capacity Reservation in which to run the instances. */
  capacityReservationId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Capacity Reservation resource group in which to run the
   * instances.
   */
  capacityReservationResourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationTargetSchema: Schema<CapacityReservationTarget> =
  s.object<CapacityReservationTarget>(
    {
      capacityReservationId: s.optional(s.string()),
      capacityReservationResourceGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
