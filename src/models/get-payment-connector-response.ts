import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialsProviderConfigurationSchema,
  type CredentialsProviderConfiguration,
} from "./credentials-provider-configuration.js";
import { provisionModeSchema, type ProvisionMode } from "./provision-mode.js";
import {
  statusAmazonBedrockConnectorsApiSchema,
  type StatusAmazonBedrockConnectorsApi,
} from "./status-amazon-bedrock-connectors-api.js";
import {
  typeGetPaymentConnectorResponseSchema,
  type TypeGetPaymentConnectorResponse,
} from "./type-get-payment-connector-response.js";

export type GetPaymentConnectorResponse = {
  /** The unique identifier of the payment connector. */
  paymentConnectorId: string;
  /** The name of the payment connector. */
  name: string;
  /** The description of the payment connector. */
  description?: string;
  /** The type of the payment connector, which determines the payment provider integration. */
  type: TypeGetPaymentConnectorResponse;
  /**
   * Specifies how the payment connector was provisioned. Payment connectors that were created
   * before this field was available return MANUAL. MANUAL - You provided the credential provider
   * configurations, so you own the credentials. Rotate them with the payment provider, then call
   * UpdatePaymentCredentialProvider. QUICK_CREATE - AgentCore provisioned the credential provider
   * for you, so the credentials are service-managed. You can rotate them with
   * RotatePaymentConnectorCredentials.
   */
  provisionMode?: ProvisionMode;
  /** The credential provider configurations for the payment connector. */
  credentialProviderConfigurations: CredentialsProviderConfiguration[];
  /** The timestamp when the payment connector was created. */
  createdAt: Date;
  /** The timestamp when the payment connector was last updated. */
  lastUpdatedAt: Date;
  /**
   * The current status of the payment connector. Possible values include CREATING, READY, UPDATING,
   * DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusAmazonBedrockConnectorsApi;
  /**
   * The URL that the user must open to complete OAuth consent. This field is only present when the
   * payment connector status is PENDING_AUTHENTICATION.
   */
  authorizationUrl?: string;
  /**
   * The timestamp when the payment connector's current service-managed credentials took effect. It
   * is first set when the credentials are provisioned and is updated by each rotation. This field
   * is present only for payment connectors with a provisionMode of QUICK_CREATE.
   */
  credentialsUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPaymentConnectorResponseSchema: Schema<GetPaymentConnectorResponse> =
  s.object<GetPaymentConnectorResponse>(
    {
      paymentConnectorId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      type: typeGetPaymentConnectorResponseSchema,
      provisionMode: s.optional(s.lazy(() => provisionModeSchema)),
      credentialProviderConfigurations: s.array(s.lazy(() => credentialsProviderConfigurationSchema)),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      status: statusAmazonBedrockConnectorsApiSchema,
      authorizationUrl: s.optional(s.string()),
      credentialsUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
