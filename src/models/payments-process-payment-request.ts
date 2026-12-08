import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentInputSchema, type PaymentInput } from "./payment-input.js";
import {
  paymentTypePaymentsProcessPaymentRequestSchema,
  type PaymentTypePaymentsProcessPaymentRequest,
} from "./payment-type-payments-process-payment-request.js";

export type PaymentsProcessPaymentRequest = {
  /** The ARN of the payment manager. */
  paymentManagerArn: string;
  /** The ID of the payment session. */
  paymentSessionId: string;
  /** The ID of the payment instrument to use. */
  paymentInstrumentId: string;
  /** The type of payment to process. */
  paymentType: PaymentTypePaymentsProcessPaymentRequest;
  /** Exactly one member is set. */
  paymentInput: PaymentInput;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsProcessPaymentRequestSchema: Schema<PaymentsProcessPaymentRequest> =
  s.object<PaymentsProcessPaymentRequest>(
    {
      paymentManagerArn: s.string(),
      paymentSessionId: s.string(),
      paymentInstrumentId: s.string(),
      paymentType: paymentTypePaymentsProcessPaymentRequestSchema,
      paymentInput: paymentInputSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
