import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the payment connector was provisioned. Payment connectors that were created before
 * this field was available return MANUAL. MANUAL - You provided the credential provider
 * configurations, so you own the credentials. Rotate them with the payment provider, then call
 * UpdatePaymentCredentialProvider. QUICK_CREATE - AgentCore provisioned the credential provider for
 * you, so the credentials are service-managed. You can rotate them with
 * RotatePaymentConnectorCredentials.
 */
export const ProvisionMode = {
  Manual: "MANUAL",
  QuickCreate: "QUICK_CREATE",
} as const;
export type ProvisionMode = (typeof ProvisionMode)[keyof typeof ProvisionMode] | (string & {});

export const provisionModeSchema: EnumSchema<ProvisionMode> = s.enumOf<ProvisionMode>(ProvisionMode);
