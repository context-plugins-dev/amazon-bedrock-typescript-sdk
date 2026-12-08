import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the payment connector, which is READY after a successful rotation. */
export const StatusRotatePaymentConnectorCredentialsResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Ready: "READY",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
  AwsMarketplaceSubscriptionRequired: "AWS_MARKETPLACE_SUBSCRIPTION_REQUIRED",
  PendingAuthentication: "PENDING_AUTHENTICATION",
  Provisioning: "PROVISIONING",
  AuthenticationExpired: "AUTHENTICATION_EXPIRED",
  AuthenticationFailed: "AUTHENTICATION_FAILED",
} as const;
export type StatusRotatePaymentConnectorCredentialsResponse =
  | (typeof StatusRotatePaymentConnectorCredentialsResponse)[keyof typeof StatusRotatePaymentConnectorCredentialsResponse]
  | (string & {});

export const statusRotatePaymentConnectorCredentialsResponseSchema: EnumSchema<StatusRotatePaymentConnectorCredentialsResponse> =
  s.enumOf<StatusRotatePaymentConnectorCredentialsResponse>(StatusRotatePaymentConnectorCredentialsResponse);
