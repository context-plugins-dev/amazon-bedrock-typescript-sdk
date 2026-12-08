import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeletePaymentSessionResponseSchema,
  type StatusDeletePaymentSessionResponse,
} from "./status-delete-payment-session-response.js";

export type DeletePaymentSessionResponse = {
  /** The status of the deletion. Always DELETED for successful hard delete. */
  status: StatusDeletePaymentSessionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePaymentSessionResponseSchema: Schema<DeletePaymentSessionResponse> =
  s.object<DeletePaymentSessionResponse>(
    {
      status: statusDeletePaymentSessionResponseSchema,
    },
    { additionalProperties: s.json() },
  );
