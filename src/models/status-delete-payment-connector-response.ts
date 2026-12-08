import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the payment connector, set to DELETING when deletion is initiated. Possible
 * values include CREATING, READY, UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and
 * DELETE_FAILED.
 */
export const StatusDeletePaymentConnectorResponse = {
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
export type StatusDeletePaymentConnectorResponse =
  | (typeof StatusDeletePaymentConnectorResponse)[keyof typeof StatusDeletePaymentConnectorResponse]
  | (string & {});

export const statusDeletePaymentConnectorResponseSchema: EnumSchema<StatusDeletePaymentConnectorResponse> =
  s.enumOf<StatusDeletePaymentConnectorResponse>(StatusDeletePaymentConnectorResponse);
