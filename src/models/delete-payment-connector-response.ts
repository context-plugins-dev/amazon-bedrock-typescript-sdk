import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeletePaymentConnectorResponseSchema,
  type StatusDeletePaymentConnectorResponse,
} from "./status-delete-payment-connector-response.js";

export type DeletePaymentConnectorResponse = {
  /**
   * The current status of the payment connector, set to DELETING when deletion is initiated.
   * Possible values include CREATING, READY, UPDATING, DELETING, CREATE_FAILED, UPDATE_FAILED, and
   * DELETE_FAILED.
   */
  status: StatusDeletePaymentConnectorResponse;
  /** The unique identifier of the deleted payment connector. */
  paymentConnectorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePaymentConnectorResponseSchema: Schema<DeletePaymentConnectorResponse> =
  s.object<DeletePaymentConnectorResponse>(
    {
      status: statusDeletePaymentConnectorResponseSchema,
      paymentConnectorId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
