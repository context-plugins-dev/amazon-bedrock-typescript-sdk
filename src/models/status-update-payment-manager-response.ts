import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the updated payment manager. Possible values include CREATING, READY,
 * UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
 */
export const StatusUpdatePaymentManagerResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Ready: "READY",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdatePaymentManagerResponse =
  | (typeof StatusUpdatePaymentManagerResponse)[keyof typeof StatusUpdatePaymentManagerResponse]
  | (string & {});

export const statusUpdatePaymentManagerResponseSchema: EnumSchema<StatusUpdatePaymentManagerResponse> =
  s.enumOf<StatusUpdatePaymentManagerResponse>(StatusUpdatePaymentManagerResponse);
