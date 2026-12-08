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

export type IdentitiesCreatePaymentCredentialProviderRequest = {
  /** Unique name for the payment credential provider. */
  name: string;
  /** The vendor type for the payment credential provider (e.g., CoinbaseCDP, StripePrivy). */
  credentialProviderVendor: CredentialProviderVendorVariantJwchpm;
  /** Exactly one member is set. */
  providerConfigurationInput: PaymentProviderConfigurationInput;
  /** Optional tags for resource organization. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCreatePaymentCredentialProviderRequestSchema: Schema<IdentitiesCreatePaymentCredentialProviderRequest> =
  s.object<IdentitiesCreatePaymentCredentialProviderRequest>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorVariantJwchpmSchema,
      providerConfigurationInput: paymentProviderConfigurationInputSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
