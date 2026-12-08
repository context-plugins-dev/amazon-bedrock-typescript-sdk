import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentCredentialProviderConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the credential provider that stores the authentication
   * credentials for the payment provider.
   */
  credentialProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentCredentialProviderConfigurationSchema: Schema<PaymentCredentialProviderConfiguration> =
  s.object<PaymentCredentialProviderConfiguration>(
    {
      credentialProviderArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
