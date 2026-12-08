import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorVariantJwchpmSchema,
  type CredentialProviderVendorVariantJwchpm,
} from "./credential-provider-vendor-variant-jwchpm.js";
import {
  paymentProviderConfigurationInputSchema,
  type PaymentProviderConfigurationInput,
} from "./payment-provider-configuration-input.js";

export type IdentitiesUpdatePaymentCredentialProviderRequest = {
  /** The name of the payment credential provider to update. */
  name: string;
  /** The vendor type for the payment credential provider (e.g., CoinbaseCDP, StripePrivy). */
  credentialProviderVendor: CredentialProviderVendorVariantJwchpm;
  /** Exactly one member is set. */
  providerConfigurationInput: PaymentProviderConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesUpdatePaymentCredentialProviderRequestSchema: Schema<IdentitiesUpdatePaymentCredentialProviderRequest> =
  s.object<IdentitiesUpdatePaymentCredentialProviderRequest>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorVariantJwchpmSchema,
      providerConfigurationInput: paymentProviderConfigurationInputSchema,
    },
    { additionalProperties: s.json() },
  );
