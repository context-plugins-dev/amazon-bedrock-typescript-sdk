import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialsProviderConfigurationSchema,
  type CredentialsProviderConfiguration,
} from "./credentials-provider-configuration.js";
import {
  provisionModePaymentsManagersConnectorsRequestSchema,
  type ProvisionModePaymentsManagersConnectorsRequest,
} from "./provision-mode-payments-managers-connectors-request.js";
import {
  typePaymentsManagersConnectorsRequestSchema,
  type TypePaymentsManagersConnectorsRequest,
} from "./type-payments-managers-connectors-request.js";

export type PaymentsManagersConnectorsRequest = {
  /** The name of the payment connector. */
  name: string;
  /** A description of the payment connector. */
  description?: string;
  /** The type of payment connector, which determines the payment provider integration. */
  type: TypePaymentsManagersConnectorsRequest;
  /**
   * The credential provider configurations for the payment connector. These configurations specify
   * how the connector authenticates with the payment provider.
   */
  credentialProviderConfigurations: CredentialsProviderConfiguration[];
  /**
   * The provision mode for creating the payment connector. If you don't specify a value, the
   * default is MANUAL. MANUAL - You provide the credential provider configurations directly.
   * QUICK_CREATE - The service orchestrates OAuth consent and provisions the credential provider
   * for you.
   */
  provisionMode?: ProvisionModePaymentsManagersConnectorsRequest;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsManagersConnectorsRequestSchema: Schema<PaymentsManagersConnectorsRequest> =
  s.object<PaymentsManagersConnectorsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      type: typePaymentsManagersConnectorsRequestSchema,
      credentialProviderConfigurations: s.array(s.lazy(() => credentialsProviderConfigurationSchema)),
      provisionMode: s.optional(s.lazy(() => provisionModePaymentsManagersConnectorsRequestSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
