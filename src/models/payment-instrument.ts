import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentInstrumentDetailsSchema,
  type PaymentInstrumentDetails,
} from "./payment-instrument-details.js";
import {
  statusAmazonBedrockPaymentsApiSchema,
  type StatusAmazonBedrockPaymentsApi,
} from "./status-amazon-bedrock-payments-api.js";

export type PaymentInstrument = {
  /** The unique identifier for this payment instrument. */
  paymentInstrumentId: string;
  /** The ARN of the payment manager that owns this payment instrument. */
  paymentManagerArn: string;
  /** The ID of the payment connector associated with this instrument. */
  paymentConnectorId: string;
  /** The user ID associated with this payment instrument. */
  userId: string;
  /**
   * The type of payment instrument (e.g., EMBEDDED_CRYPTO_WALLET).
   *
   * @default "EMBEDDED_CRYPTO_WALLET"
   */
  paymentInstrumentType?: "EMBEDDED_CRYPTO_WALLET";
  /** Exactly one member is set. */
  paymentInstrumentDetails: PaymentInstrumentDetails;
  /** The timestamp when this payment instrument was created. */
  createdAt: Date;
  /** The current status of this payment instrument. */
  status: StatusAmazonBedrockPaymentsApi;
  /** The timestamp when this payment instrument was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentInstrumentSchema: Schema<PaymentInstrument> = s.object<PaymentInstrument>(
  {
    paymentInstrumentId: s.string(),
    paymentManagerArn: s.string(),
    paymentConnectorId: s.string(),
    userId: s.string(),
    paymentInstrumentType: s.defaulted(s.literal("EMBEDDED_CRYPTO_WALLET"), "EMBEDDED_CRYPTO_WALLET"),
    paymentInstrumentDetails: paymentInstrumentDetailsSchema,
    createdAt: s.dateTime(),
    status: statusAmazonBedrockPaymentsApiSchema,
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
