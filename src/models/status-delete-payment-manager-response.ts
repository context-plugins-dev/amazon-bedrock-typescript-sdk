import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the payment manager, set to DELETING when deletion is initiated. Possible
 * values include CREATING, READY, UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and
 * DELETE_FAILED.
 */
export const StatusDeletePaymentManagerResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Ready: "READY",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeletePaymentManagerResponse =
  | (typeof StatusDeletePaymentManagerResponse)[keyof typeof StatusDeletePaymentManagerResponse]
  | (string & {});

export const statusDeletePaymentManagerResponseSchema: EnumSchema<StatusDeletePaymentManagerResponse> =
  s.enumOf<StatusDeletePaymentManagerResponse>(StatusDeletePaymentManagerResponse);
