import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentInstrumentSchema, type PaymentInstrument } from "./payment-instrument.js";

export type CreatePaymentInstrumentResponse = {
  paymentInstrument: PaymentInstrument;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPaymentInstrumentResponseSchema: Schema<CreatePaymentInstrumentResponse> =
  s.object<CreatePaymentInstrumentResponse>(
    {
      paymentInstrument: paymentInstrumentSchema,
    },
    { additionalProperties: s.json() },
  );
