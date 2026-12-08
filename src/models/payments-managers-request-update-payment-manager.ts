import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypePaymentsManagersRequestUpdatePaymentManagerSchema,
  type AuthorizerTypePaymentsManagersRequestUpdatePaymentManager,
} from "./authorizer-type-payments-managers-request-update-payment-manager.js";

export type PaymentsManagersRequestUpdatePaymentManager = {
  /** The updated description of the payment manager. */
  description?: string;
  /** The updated authorizer type for the payment manager. */
  authorizerType?: AuthorizerTypePaymentsManagersRequestUpdatePaymentManager;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** The updated Amazon Resource Name (ARN) of the IAM role for the payment manager. */
  roleArn?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The updated Amazon Resource Name (ARN) of the customer managed KMS key used to encrypt
   * sensitive payment manager data at rest.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsManagersRequestUpdatePaymentManagerSchema: Schema<PaymentsManagersRequestUpdatePaymentManager> =
  s.object<PaymentsManagersRequestUpdatePaymentManager>(
    {
      description: s.optional(s.string()),
      authorizerType: s.optional(
        s.lazy(() => authorizerTypePaymentsManagersRequestUpdatePaymentManagerSchema),
      ),
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      roleArn: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
