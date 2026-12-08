import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialsProviderConfigurationSchema,
  type CredentialsProviderConfiguration,
} from "./credentials-provider-configuration.js";
import {
  statusAmazonBedrockConnectorsApiSchema,
  type StatusAmazonBedrockConnectorsApi,
} from "./status-amazon-bedrock-connectors-api.js";
import {
  typeAmazonBedrockConnectorsApiSchema,
  type TypeAmazonBedrockConnectorsApi,
} from "./type-amazon-bedrock-connectors-api.js";

export type CreatePaymentConnectorResponse = {
  /** The unique identifier of the created payment connector. */
  paymentConnectorId: string;
  /** The unique identifier of the parent payment manager. */
  paymentManagerId: string;
  /** The name of the created payment connector. */
  name: string;
  /** The type of the created payment connector. */
  type: TypeAmazonBedrockConnectorsApi;
  /** The credential provider configurations for the created payment connector. */
  credentialProviderConfigurations: CredentialsProviderConfiguration[];
  /** The timestamp when the payment connector was created. */
  createdAt: Date;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPaymentConnectorResponseSchema: Schema<CreatePaymentConnectorResponse> =
  s.object<CreatePaymentConnectorResponse>(
    {
      paymentConnectorId: s.string(),
      paymentManagerId: s.string(),
      name: s.string(),
      type: typeAmazonBedrockConnectorsApiSchema,
      credentialProviderConfigurations: s.array(s.lazy(() => credentialsProviderConfigurationSchema)),
      createdAt: s.dateTime(),
      status: statusAmazonBedrockConnectorsApiSchema,
      authorizationUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
