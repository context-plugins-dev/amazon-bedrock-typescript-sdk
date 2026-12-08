import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { embeddedCryptoWalletSchema, type EmbeddedCryptoWallet } from "./embedded-crypto-wallet.js";

/** Exactly one member is set. */
export type PaymentInstrumentDetails = {
  embeddedCryptoWallet?: EmbeddedCryptoWallet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentInstrumentDetailsSchema: Schema<PaymentInstrumentDetails> =
  s.object<PaymentInstrumentDetails>(
    {
      embeddedCryptoWallet: s.optional(s.lazy(() => embeddedCryptoWalletSchema)),
    },
    { additionalProperties: s.json() },
  );
