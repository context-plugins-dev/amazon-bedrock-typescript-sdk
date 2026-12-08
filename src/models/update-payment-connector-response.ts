import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialsProviderConfigurationSchema,
  type CredentialsProviderConfiguration,
} from "./credentials-provider-configuration.js";
import {
  statusUpdatePaymentConnectorResponseSchema,
  type StatusUpdatePaymentConnectorResponse,
} from "./status-update-payment-connector-response.js";
import {
  typeUpdatePaymentConnectorResponseSchema,
  type TypeUpdatePaymentConnectorResponse,
} from "./type-update-payment-connector-response.js";

export type UpdatePaymentConnectorResponse = {
  /** The unique identifier of the updated payment connector. */
  paymentConnectorId: string;
  /** The unique identifier of the parent payment manager. */
  paymentManagerId: string;
  /** The name of the updated payment connector. */
  name: string;
  /** The type of the updated payment connector. */
  type: TypeUpdatePaymentConnectorResponse;
  /** The credential provider configurations for the updated payment connector. */
  credentialProviderConfigurations: CredentialsProviderConfiguration[];
  /** The timestamp when the payment connector was last updated. */
  lastUpdatedAt: Date;
  /**
   * The current status of the updated payment connector. Possible values include CREATING, READY,
   * UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusUpdatePaymentConnectorResponse;
  /**
   * The URL that the user must open to complete OAuth consent. This field is only present when the
   * payment connector status is PENDING_AUTHENTICATION.
   */
  authorizationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePaymentConnectorResponseSchema: Schema<UpdatePaymentConnectorResponse> =
  s.object<UpdatePaymentConnectorResponse>(
    {
      paymentConnectorId: s.string(),
      paymentManagerId: s.string(),
      name: s.string(),
      type: typeUpdatePaymentConnectorResponseSchema,
      credentialProviderConfigurations: s.array(s.lazy(() => credentialsProviderConfigurationSchema)),
      lastUpdatedAt: s.dateTime(),
      status: statusUpdatePaymentConnectorResponseSchema,
      authorizationUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
