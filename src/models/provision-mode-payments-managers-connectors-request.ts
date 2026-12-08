import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The provision mode for creating the payment connector. If you don't specify a value, the default
 * is MANUAL. MANUAL - You provide the credential provider configurations directly. QUICK_CREATE -
 * The service orchestrates OAuth consent and provisions the credential provider for you.
 */
export const ProvisionModePaymentsManagersConnectorsRequest = {
  Manual: "MANUAL",
  QuickCreate: "QUICK_CREATE",
} as const;
export type ProvisionModePaymentsManagersConnectorsRequest =
  | (typeof ProvisionModePaymentsManagersConnectorsRequest)[keyof typeof ProvisionModePaymentsManagersConnectorsRequest]
  | (string & {});

export const provisionModePaymentsManagersConnectorsRequestSchema: EnumSchema<ProvisionModePaymentsManagersConnectorsRequest> =
  s.enumOf<ProvisionModePaymentsManagersConnectorsRequest>(ProvisionModePaymentsManagersConnectorsRequest);
