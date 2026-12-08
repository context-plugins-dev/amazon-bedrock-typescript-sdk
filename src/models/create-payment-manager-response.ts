import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeAmazonBedrockPaymentsApiSchema,
  type AuthorizerTypeAmazonBedrockPaymentsApi,
} from "./authorizer-type-amazon-bedrock-payments-api.js";
import { statusCreatingSchema, type StatusCreating } from "./status-creating.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type CreatePaymentManagerResponse = {
  /** The Amazon Resource Name (ARN) of the created payment manager. */
  paymentManagerArn: string;
  /** The unique identifier of the created payment manager. */
  paymentManagerId: string;
  /** The name of the created payment manager. */
  name: string;
  /** The type of authorizer for the created payment manager. */
  authorizerType: AuthorizerTypeAmazonBedrockPaymentsApi;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** The Amazon Resource Name (ARN) of the IAM role associated with the created payment manager. */
  roleArn: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** The timestamp when the payment manager was created. */
  createdAt: Date;
  /**
   * The current status of the payment manager. Possible values include CREATING, READY, UPDATING,
   * DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusCreating;
  /** The tags associated with the created payment manager. */
  tags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at
   * rest, if configured.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPaymentManagerResponseSchema: Schema<CreatePaymentManagerResponse> =
  s.object<CreatePaymentManagerResponse>(
    {
      paymentManagerArn: s.string(),
      paymentManagerId: s.string(),
      name: s.string(),
      authorizerType: authorizerTypeAmazonBedrockPaymentsApiSchema,
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      roleArn: s.string(),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      createdAt: s.dateTime(),
      status: statusCreatingSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
