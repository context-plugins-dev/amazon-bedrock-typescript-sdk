import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coinbaseCdpTokenRequestInputSchema,
  type CoinbaseCdpTokenRequestInput,
} from "./coinbase-cdp-token-request-input.js";
import {
  stripePrivyTokenRequestInputSchema,
  type StripePrivyTokenRequestInput,
} from "./stripe-privy-token-request-input.js";

/** Exactly one member is set. */
export type PaymentTokenRequestInput = {
  coinbaseCdpTokenRequest?: CoinbaseCdpTokenRequestInput;
  stripePrivyTokenRequest?: StripePrivyTokenRequestInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentTokenRequestInputSchema: Schema<PaymentTokenRequestInput> =
  s.object<PaymentTokenRequestInput>(
    {
      coinbaseCdpTokenRequest: s.optional(s.lazy(() => coinbaseCdpTokenRequestInputSchema)),
      stripePrivyTokenRequest: s.optional(s.lazy(() => stripePrivyTokenRequestInputSchema)),
    },
    { additionalProperties: s.json() },
  );
