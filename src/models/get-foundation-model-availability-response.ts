import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agreementAvailabilitySchema, type AgreementAvailability } from "./agreement-availability.js";
import { authorizationStatusSchema, type AuthorizationStatus } from "./authorization-status.js";
import { entitlementAvailabilitySchema, type EntitlementAvailability } from "./entitlement-availability.js";
import { regionAvailabilitySchema, type RegionAvailability } from "./region-availability.js";

export type GetFoundationModelAvailabilityResponse = {
  /** The model Id of the foundation model. */
  modelId: string;
  agreementAvailability: AgreementAvailability;
  /** Authorization status. */
  authorizationStatus: AuthorizationStatus;
  /** Entitlement availability. */
  entitlementAvailability: EntitlementAvailability;
  /** Region availability. */
  regionAvailability: RegionAvailability;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFoundationModelAvailabilityResponseSchema: Schema<GetFoundationModelAvailabilityResponse> =
  s.object<GetFoundationModelAvailabilityResponse>(
    {
      modelId: s.string(),
      agreementAvailability: agreementAvailabilitySchema,
      authorizationStatus: authorizationStatusSchema,
      entitlementAvailability: entitlementAvailabilitySchema,
      regionAvailability: regionAvailabilitySchema,
    },
    { additionalProperties: s.json() },
  );
