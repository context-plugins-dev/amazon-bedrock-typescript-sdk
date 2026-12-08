import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerTypeUpdatePaymentManagerResponseSchema,
  type AuthorizerTypeUpdatePaymentManagerResponse,
} from "./authorizer-type-update-payment-manager-response.js";
import {
  statusUpdatePaymentManagerResponseSchema,
  type StatusUpdatePaymentManagerResponse,
} from "./status-update-payment-manager-response.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type UpdatePaymentManagerResponse = {
  /** The Amazon Resource Name (ARN) of the updated payment manager. */
  paymentManagerArn: string;
  /** The unique identifier of the updated payment manager. */
  paymentManagerId: string;
  /** The name of the updated payment manager. */
  name: string;
  /** The type of authorizer for the updated payment manager. */
  authorizerType: AuthorizerTypeUpdatePaymentManagerResponse;
  /** The Amazon Resource Name (ARN) of the IAM role associated with the updated payment manager. */
  roleArn: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** The timestamp when the payment manager was last updated. */
  lastUpdatedAt: Date;
  /**
   * The current status of the updated payment manager. Possible values include CREATING, READY,
   * UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
   */
  status: StatusUpdatePaymentManagerResponse;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at
   * rest, if configured.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePaymentManagerResponseSchema: Schema<UpdatePaymentManagerResponse> =
  s.object<UpdatePaymentManagerResponse>(
    {
      paymentManagerArn: s.string(),
      paymentManagerId: s.string(),
      name: s.string(),
      authorizerType: authorizerTypeUpdatePaymentManagerResponseSchema,
      roleArn: s.string(),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      lastUpdatedAt: s.dateTime(),
      status: statusUpdatePaymentManagerResponseSchema,
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
