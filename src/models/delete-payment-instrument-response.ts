import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeletePaymentInstrumentResponseSchema,
  type StatusDeletePaymentInstrumentResponse,
} from "./status-delete-payment-instrument-response.js";

export type DeletePaymentInstrumentResponse = {
  /** The status of the instrument after deletion. Always DELETED for successful soft delete. */
  status: StatusDeletePaymentInstrumentResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePaymentInstrumentResponseSchema: Schema<DeletePaymentInstrumentResponse> =
  s.object<DeletePaymentInstrumentResponse>(
    {
      status: statusDeletePaymentInstrumentResponseSchema,
    },
    { additionalProperties: s.json() },
  );
