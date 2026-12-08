import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorSchema,
  type CredentialProviderVendor,
} from "./credential-provider-vendor.js";
import {
  paymentProviderConfigurationOutputSchema,
  type PaymentProviderConfigurationOutput,
} from "./payment-provider-configuration-output.js";

export type CreatePaymentCredentialProviderResponse = {
  /** The name of the created payment credential provider. */
  name: string;
  /** The vendor type for the created payment credential provider. */
  credentialProviderVendor: CredentialProviderVendor;
  /** The Amazon Resource Name (ARN) of the created payment credential provider. */
  credentialProviderArn: string;
  /** Exactly one member is set. */
  providerConfigurationOutput: PaymentProviderConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPaymentCredentialProviderResponseSchema: Schema<CreatePaymentCredentialProviderResponse> =
  s.object<CreatePaymentCredentialProviderResponse>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorSchema,
      credentialProviderArn: s.string(),
      providerConfigurationOutput: paymentProviderConfigurationOutputSchema,
    },
    { additionalProperties: s.json() },
  );
