import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentCredentialProviderConfigurationSchema,
  type PaymentCredentialProviderConfiguration,
} from "./payment-credential-provider-configuration.js";

/** Exactly one member is set. */
export type CredentialsProviderConfiguration = {
  coinbaseCdp?: PaymentCredentialProviderConfiguration;
  stripePrivy?: PaymentCredentialProviderConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsProviderConfigurationSchema: Schema<CredentialsProviderConfiguration> =
  s.object<CredentialsProviderConfiguration>(
    {
      coinbaseCdp: s.optional(s.lazy(() => paymentCredentialProviderConfigurationSchema)),
      stripePrivy: s.optional(s.lazy(() => paymentCredentialProviderConfigurationSchema)),
      _keysMap: {
        coinbaseCdp: "coinbaseCDP",
      },
    },
    { additionalProperties: s.json() },
  );
