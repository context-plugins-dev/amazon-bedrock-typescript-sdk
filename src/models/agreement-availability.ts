import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAgreementAvailabilitySchema,
  type StatusAgreementAvailability,
} from "./status-agreement-availability.js";

export type AgreementAvailability = {
  /** Status of the agreement. */
  status: StatusAgreementAvailability;
  /** Error message. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agreementAvailabilitySchema: Schema<AgreementAvailability> = s.object<AgreementAvailability>(
  {
    status: statusAgreementAvailabilitySchema,
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
