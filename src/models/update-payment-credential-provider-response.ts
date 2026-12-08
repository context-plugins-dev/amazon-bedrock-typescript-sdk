import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorUpdatePaymentCredentialProviderResponseSchema,
  type CredentialProviderVendorUpdatePaymentCredentialProviderResponse,
} from "./credential-provider-vendor-update-payment-credential-provider-response.js";
import {
  paymentProviderConfigurationOutputSchema,
  type PaymentProviderConfigurationOutput,
} from "./payment-provider-configuration-output.js";

export type UpdatePaymentCredentialProviderResponse = {
  /** The name of the updated payment credential provider. */
  name: string;
  /** The vendor type for the updated payment credential provider. */
  credentialProviderVendor: CredentialProviderVendorUpdatePaymentCredentialProviderResponse;
  /** The Amazon Resource Name (ARN) of the updated payment credential provider. */
  credentialProviderArn: string;
  /** Exactly one member is set. */
  providerConfigurationOutput: PaymentProviderConfigurationOutput;
  /** The timestamp when the payment credential provider was created. */
  createdTime: string;
  /** The timestamp when the payment credential provider was last updated. */
  lastUpdatedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePaymentCredentialProviderResponseSchema: Schema<UpdatePaymentCredentialProviderResponse> =
  s.object<UpdatePaymentCredentialProviderResponse>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorUpdatePaymentCredentialProviderResponseSchema,
      credentialProviderArn: s.string(),
      providerConfigurationOutput: paymentProviderConfigurationOutputSchema,
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
