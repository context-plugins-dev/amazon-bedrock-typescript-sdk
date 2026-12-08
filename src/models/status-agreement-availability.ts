import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the agreement. */
export const StatusAgreementAvailability = {
  Available: "AVAILABLE",
  Pending: "PENDING",
  NotAvailable: "NOT_AVAILABLE",
  Error: "ERROR",
} as const;
export type StatusAgreementAvailability =
  | (typeof StatusAgreementAvailability)[keyof typeof StatusAgreementAvailability]
  | (string & {});

export const statusAgreementAvailabilitySchema: EnumSchema<StatusAgreementAvailability> =
  s.enumOf<StatusAgreementAvailability>(StatusAgreementAvailability);
