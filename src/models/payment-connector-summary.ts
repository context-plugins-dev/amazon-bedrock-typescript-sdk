import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisionModeAmazonBedrockOperationsApiSchema,
  type ProvisionModeAmazonBedrockOperationsApi,
} from "./provision-mode-amazon-bedrock-operations-api.js";
import {
  statusPaymentConnectorSummarySchema,
  type StatusPaymentConnectorSummary,
} from "./status-payment-connector-summary.js";
import {
  typePaymentConnectorSummarySchema,
  type TypePaymentConnectorSummary,
} from "./type-payment-connector-summary.js";

export type PaymentConnectorSummary = {
  /** The unique identifier of the payment connector. */
  paymentConnectorId: string;
  /** The name of the payment connector. */
  name: string;
  /** The type of the payment connector, which determines the payment provider integration. */
  type: TypePaymentConnectorSummary;
  /**
   * Specifies how the payment connector was provisioned. Payment connectors that were created
   * before this field was available return MANUAL. MANUAL - You provided the credential provider
   * configurations, so you own the credentials. QUICK_CREATE - AgentCore provisioned the credential
   * provider for you, so the credentials are service-managed and you can rotate them with
   * RotatePaymentConnectorCredentials.
   */
  provisionMode?: ProvisionModeAmazonBedrockOperationsApi;
  /**
   * The current status of the payment connector. Possible values include CREATING, READY, UPDATING,
   * DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusPaymentConnectorSummary;
  /** The timestamp when the payment connector was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentConnectorSummarySchema: Schema<PaymentConnectorSummary> =
  s.object<PaymentConnectorSummary>(
    {
      paymentConnectorId: s.string(),
      name: s.string(),
      type: typePaymentConnectorSummarySchema,
      provisionMode: s.optional(s.lazy(() => provisionModeAmazonBedrockOperationsApiSchema)),
      status: statusPaymentConnectorSummarySchema,
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
