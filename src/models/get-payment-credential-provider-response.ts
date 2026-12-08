import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorVariantIkiorhSchema,
  type CredentialProviderVendorVariantIkiorh,
} from "./credential-provider-vendor-variant-ikiorh.js";
import {
  paymentProviderConfigurationOutputSchema,
  type PaymentProviderConfigurationOutput,
} from "./payment-provider-configuration-output.js";

export type GetPaymentCredentialProviderResponse = {
  /** The name of the payment credential provider. */
  name: string;
  /** The Amazon Resource Name (ARN) of the payment credential provider. */
  credentialProviderArn: string;
  /** The vendor type for the payment credential provider. */
  credentialProviderVendor: CredentialProviderVendorVariantIkiorh;
  /** Exactly one member is set. */
  providerConfigurationOutput: PaymentProviderConfigurationOutput;
  /** The timestamp when the payment credential provider was created. */
  createdTime: string;
  /** The timestamp when the payment credential provider was last updated. */
  lastUpdatedTime: string;
  /** The tags associated with the payment credential provider. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPaymentCredentialProviderResponseSchema: Schema<GetPaymentCredentialProviderResponse> =
  s.object<GetPaymentCredentialProviderResponse>(
    {
      name: s.string(),
      credentialProviderArn: s.string(),
      credentialProviderVendor: credentialProviderVendorVariantIkiorhSchema,
      providerConfigurationOutput: paymentProviderConfigurationOutputSchema,
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
