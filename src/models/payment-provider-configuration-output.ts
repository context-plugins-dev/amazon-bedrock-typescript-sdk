import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coinbaseCdpConfigurationOutputSchema,
  type CoinbaseCdpConfigurationOutput,
} from "./coinbase-cdp-configuration-output.js";
import {
  stripePrivyConfigurationOutputSchema,
  type StripePrivyConfigurationOutput,
} from "./stripe-privy-configuration-output.js";

/** Exactly one member is set. */
export type PaymentProviderConfigurationOutput = {
  coinbaseCdpConfiguration?: CoinbaseCdpConfigurationOutput;
  stripePrivyConfiguration?: StripePrivyConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentProviderConfigurationOutputSchema: Schema<PaymentProviderConfigurationOutput> =
  s.object<PaymentProviderConfigurationOutput>(
    {
      coinbaseCdpConfiguration: s.optional(s.lazy(() => coinbaseCdpConfigurationOutputSchema)),
      stripePrivyConfiguration: s.optional(s.lazy(() => stripePrivyConfigurationOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
