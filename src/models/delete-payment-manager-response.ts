import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeletePaymentManagerResponseSchema,
  type StatusDeletePaymentManagerResponse,
} from "./status-delete-payment-manager-response.js";

export type DeletePaymentManagerResponse = {
  /**
   * The current status of the payment manager, set to DELETING when deletion is initiated. Possible
   * values include CREATING, READY, UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and
   * DELETE_FAILED.
   */
  status: StatusDeletePaymentManagerResponse;
  /** The unique identifier of the deleted payment manager. */
  paymentManagerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePaymentManagerResponseSchema: Schema<DeletePaymentManagerResponse> =
  s.object<DeletePaymentManagerResponse>(
    {
      status: statusDeletePaymentManagerResponseSchema,
      paymentManagerId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
