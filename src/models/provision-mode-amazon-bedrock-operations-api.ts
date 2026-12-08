import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the payment connector was provisioned. Payment connectors that were created before
 * this field was available return MANUAL. MANUAL - You provided the credential provider
 * configurations, so you own the credentials. QUICK_CREATE - AgentCore provisioned the credential
 * provider for you, so the credentials are service-managed and you can rotate them with
 * RotatePaymentConnectorCredentials.
 */
export const ProvisionModeAmazonBedrockOperationsApi = {
  Manual: "MANUAL",
  QuickCreate: "QUICK_CREATE",
} as const;
export type ProvisionModeAmazonBedrockOperationsApi =
  | (typeof ProvisionModeAmazonBedrockOperationsApi)[keyof typeof ProvisionModeAmazonBedrockOperationsApi]
  | (string & {});

export const provisionModeAmazonBedrockOperationsApiSchema: EnumSchema<ProvisionModeAmazonBedrockOperationsApi> =
  s.enumOf<ProvisionModeAmazonBedrockOperationsApi>(ProvisionModeAmazonBedrockOperationsApi);
