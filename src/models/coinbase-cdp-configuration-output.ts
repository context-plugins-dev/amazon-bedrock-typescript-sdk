import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeySecretSourceVariantTboouxSchema,
  type ApiKeySecretSourceVariantTbooux,
} from "./api-key-secret-source-variant-tbooux.js";
import { secretSchema, type Secret } from "./secret.js";
import {
  walletSecretSourceCoinbaseCdpConfigurationOutputSchema,
  type WalletSecretSourceCoinbaseCdpConfigurationOutput,
} from "./wallet-secret-source-coinbase-cdp-configuration-output.js";

export type CoinbaseCdpConfigurationOutput = {
  /** The API key identifier provided by Coinbase Developer Platform. */
  apiKeyId: string;
  apiKeySecretArn: Secret;
  /**
   * The JSON key used to extract the API key secret value from the Amazon Web Services Secrets
   * Manager secret.
   */
  apiKeySecretJsonKey?: string;
  /**
   * The source type of the API key secret. Either MANAGED if the secret is managed by the service,
   * or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  apiKeySecretSource?: ApiKeySecretSourceVariantTbooux;
  walletSecretArn: Secret;
  /**
   * The JSON key used to extract the wallet secret value from the Amazon Web Services Secrets
   * Manager secret.
   */
  walletSecretJsonKey?: string;
  /**
   * The source type of the wallet secret. Either MANAGED if the secret is managed by the service,
   * or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  walletSecretSource?: WalletSecretSourceCoinbaseCdpConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinbaseCdpConfigurationOutputSchema: Schema<CoinbaseCdpConfigurationOutput> =
  s.object<CoinbaseCdpConfigurationOutput>(
    {
      apiKeyId: s.string(),
      apiKeySecretArn: secretSchema,
      apiKeySecretJsonKey: s.optional(s.string()),
      apiKeySecretSource: s.optional(s.lazy(() => apiKeySecretSourceVariantTboouxSchema)),
      walletSecretArn: secretSchema,
      walletSecretJsonKey: s.optional(s.string()),
      walletSecretSource: s.optional(s.lazy(() => walletSecretSourceCoinbaseCdpConfigurationOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
