import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialsProviderConfigurationSchema,
  type CredentialsProviderConfiguration,
} from "./credentials-provider-configuration.js";
import {
  typePaymentsManagersConnectorsRequestUpdatePaymentConnectorSchema,
  type TypePaymentsManagersConnectorsRequestUpdatePaymentConnector,
} from "./type-payments-managers-connectors-request-update-payment-connector.js";

export type PaymentsManagersConnectorsRequestUpdatePaymentConnector = {
  /** The updated description of the payment connector. */
  description?: string;
  /** The updated type of the payment connector. */
  type?: TypePaymentsManagersConnectorsRequestUpdatePaymentConnector;
  /** The updated credential provider configurations for the payment connector. */
  credentialProviderConfigurations?: CredentialsProviderConfiguration[];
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

export const paymentsManagersConnectorsRequestUpdatePaymentConnectorSchema: Schema<PaymentsManagersConnectorsRequestUpdatePaymentConnector> =
  s.object<PaymentsManagersConnectorsRequestUpdatePaymentConnector>(
    {
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typePaymentsManagersConnectorsRequestUpdatePaymentConnectorSchema)),
      credentialProviderConfigurations: s.optional(
        s.array(s.lazy(() => credentialsProviderConfigurationSchema)),
      ),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
