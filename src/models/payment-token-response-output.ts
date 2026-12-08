import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coinbaseCdpTokenResponseOutputSchema,
  type CoinbaseCdpTokenResponseOutput,
} from "./coinbase-cdp-token-response-output.js";
import {
  stripePrivyTokenResponseOutputSchema,
  type StripePrivyTokenResponseOutput,
} from "./stripe-privy-token-response-output.js";

/** Exactly one member is set. */
export type PaymentTokenResponseOutput = {
  coinbaseCdpTokenResponse?: CoinbaseCdpTokenResponseOutput;
  stripePrivyTokenResponse?: StripePrivyTokenResponseOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentTokenResponseOutputSchema: Schema<PaymentTokenResponseOutput> =
  s.object<PaymentTokenResponseOutput>(
    {
      coinbaseCdpTokenResponse: s.optional(s.lazy(() => coinbaseCdpTokenResponseOutputSchema)),
      stripePrivyTokenResponse: s.optional(s.lazy(() => stripePrivyTokenResponseOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
