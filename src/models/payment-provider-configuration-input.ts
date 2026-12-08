import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coinbaseCdpConfigurationInputSchema,
  type CoinbaseCdpConfigurationInput,
} from "./coinbase-cdp-configuration-input.js";
import {
  stripePrivyConfigurationInputSchema,
  type StripePrivyConfigurationInput,
} from "./stripe-privy-configuration-input.js";

/** Exactly one member is set. */
export type PaymentProviderConfigurationInput = {
  coinbaseCdpConfiguration?: CoinbaseCdpConfigurationInput;
  stripePrivyConfiguration?: StripePrivyConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentProviderConfigurationInputSchema: Schema<PaymentProviderConfigurationInput> =
  s.object<PaymentProviderConfigurationInput>(
    {
      coinbaseCdpConfiguration: s.optional(s.lazy(() => coinbaseCdpConfigurationInputSchema)),
      stripePrivyConfiguration: s.optional(s.lazy(() => stripePrivyConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
