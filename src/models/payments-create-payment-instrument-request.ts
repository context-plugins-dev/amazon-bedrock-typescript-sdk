import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentInstrumentDetailsSchema,
  type PaymentInstrumentDetails,
} from "./payment-instrument-details.js";

export type PaymentsCreatePaymentInstrumentRequest = {
  /** The ARN of the payment manager that owns this payment instrument. */
  paymentManagerArn: string;
  /** The ID of the payment connector to use for this instrument. */
  paymentConnectorId: string;
  /** The type of payment instrument being created. @default "EMBEDDED_CRYPTO_WALLET" */
  paymentInstrumentType?: "EMBEDDED_CRYPTO_WALLET";
  /** Exactly one member is set. */
  paymentInstrumentDetails: PaymentInstrumentDetails;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsCreatePaymentInstrumentRequestSchema: Schema<PaymentsCreatePaymentInstrumentRequest> =
  s.object<PaymentsCreatePaymentInstrumentRequest>(
    {
      paymentManagerArn: s.string(),
      paymentConnectorId: s.string(),
      paymentInstrumentType: s.defaulted(s.literal("EMBEDDED_CRYPTO_WALLET"), "EMBEDDED_CRYPTO_WALLET"),
      paymentInstrumentDetails: paymentInstrumentDetailsSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
