import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentSessionSchema, type PaymentSession } from "./payment-session.js";

export type CreatePaymentSessionResponse = {
  paymentSession: PaymentSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPaymentSessionResponseSchema: Schema<CreatePaymentSessionResponse> =
  s.object<CreatePaymentSessionResponse>(
    {
      paymentSession: paymentSessionSchema,
    },
    { additionalProperties: s.json() },
  );
