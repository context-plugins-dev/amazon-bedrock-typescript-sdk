import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypePaymentsManagersRequestSchema,
  type AuthorizerTypePaymentsManagersRequest,
} from "./authorizer-type-payments-managers-request.js";

export type PaymentsManagersRequest = {
  /** The name of the payment manager. */
  name: string;
  /** A description of the payment manager. */
  description?: string;
  /**
   * The type of authorizer to use for the payment manager. CUSTOM_JWT - Authorize with a bearer
   * token. AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
   */
  authorizerType: AuthorizerTypePaymentsManagersRequest;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the payment manager assumes to access
   * resources on your behalf.
   */
  roleArn: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A map of tag keys and values to assign to the payment manager. */
  tags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key to use for encrypting sensitive
   * payment manager data at rest. If you don't specify a key, the data is encrypted with an Amazon
   * Web Services owned key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsManagersRequestSchema: Schema<PaymentsManagersRequest> =
  s.object<PaymentsManagersRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      authorizerType: authorizerTypePaymentsManagersRequestSchema,
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      roleArn: s.string(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
