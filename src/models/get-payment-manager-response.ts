import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeVariantXpcyclSchema,
  type AuthorizerTypeVariantXpcycl,
} from "./authorizer-type-variant-xpcycl.js";
import { statusCreatingSchema, type StatusCreating } from "./status-creating.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type GetPaymentManagerResponse = {
  /** The Amazon Resource Name (ARN) of the payment manager. */
  paymentManagerArn: string;
  /** The unique identifier of the payment manager. */
  paymentManagerId: string;
  /** The name of the payment manager. */
  name: string;
  /** The description of the payment manager. */
  description?: string;
  /**
   * The type of authorizer used by the payment manager. CUSTOM_JWT - Authorize with a bearer token.
   * AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
   */
  authorizerType: AuthorizerTypeVariantXpcycl;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** The Amazon Resource Name (ARN) of the IAM role associated with the payment manager. */
  roleArn: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** The timestamp when the payment manager was created. */
  createdAt: Date;
  /** The timestamp when the payment manager was last updated. */
  lastUpdatedAt: Date;
  /**
   * The current status of the payment manager. Possible values include CREATING, READY, UPDATING,
   * DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusCreating;
  /** The tags associated with the payment manager. */
  tags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at
   * rest, if configured.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPaymentManagerResponseSchema: Schema<GetPaymentManagerResponse> =
  s.object<GetPaymentManagerResponse>(
    {
      paymentManagerArn: s.string(),
      paymentManagerId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      authorizerType: authorizerTypeVariantXpcyclSchema,
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      roleArn: s.string(),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      status: statusCreatingSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
