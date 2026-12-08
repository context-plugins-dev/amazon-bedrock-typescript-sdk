import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chainPaymentsGetPaymentInstrumentBalanceRequestSchema,
  type ChainPaymentsGetPaymentInstrumentBalanceRequest,
} from "./chain-payments-get-payment-instrument-balance-request.js";

export type PaymentsGetPaymentInstrumentBalanceRequest = {
  /** The ARN of the payment manager that owns this payment instrument. */
  paymentManagerArn: string;
  /** The ID of the payment connector associated with this instrument. */
  paymentConnectorId: string;
  /** The ID of the payment instrument to query balance for. */
  paymentInstrumentId: string;
  /**
   * The specific blockchain chain to query balance on. Required because balances are
   * chain-specific.
   */
  chain: ChainPaymentsGetPaymentInstrumentBalanceRequest;
  /**
   * The token to query balance for. Only tokens supported for X402 payments are returned.
   *
   * @default "USDC"
   */
  token?: "USDC";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsGetPaymentInstrumentBalanceRequestSchema: Schema<PaymentsGetPaymentInstrumentBalanceRequest> =
  s.object<PaymentsGetPaymentInstrumentBalanceRequest>(
    {
      paymentManagerArn: s.string(),
      paymentConnectorId: s.string(),
      paymentInstrumentId: s.string(),
      chain: chainPaymentsGetPaymentInstrumentBalanceRequestSchema,
      token: s.defaulted(s.literal("USDC"), "USDC"),
    },
    { additionalProperties: s.json() },
  );
