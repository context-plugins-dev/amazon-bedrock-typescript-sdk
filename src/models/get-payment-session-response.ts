import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentSessionSchema, type PaymentSession } from "./payment-session.js";

export type GetPaymentSessionResponse = {
  paymentSession: PaymentSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPaymentSessionResponseSchema: Schema<GetPaymentSessionResponse> =
  s.object<GetPaymentSessionResponse>(
    {
      paymentSession: paymentSessionSchema,
    },
    { additionalProperties: s.json() },
  );
