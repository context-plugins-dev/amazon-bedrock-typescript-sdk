import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeySecretSourceSchema, type ApiKeySecretSource } from "./api-key-secret-source.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";
import { walletSecretSourceSchema, type WalletSecretSource } from "./wallet-secret-source.js";

export type CoinbaseCdpConfigurationInput = {
  /** The API key identifier provided by Coinbase Developer Platform. */
  apiKeyId: string;
  /** The API key secret provided by Coinbase Developer Platform. */
  apiKeySecret?: string;
  /**
   * The source type of the API key secret for the Coinbase Developer Platform. Use MANAGED if the
   * secret is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web
   * Services Secrets Manager.
   */
  apiKeySecretSource?: ApiKeySecretSource;
  apiKeySecretConfig?: SecretReference;
  /** The wallet secret provided by Coinbase Developer Platform. */
  walletSecret?: string;
  /**
   * The source type of the wallet secret for the Coinbase Developer Platform. Use MANAGED if the
   * secret is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web
   * Services Secrets Manager.
   */
  walletSecretSource?: WalletSecretSource;
  walletSecretConfig?: SecretReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinbaseCdpConfigurationInputSchema: Schema<CoinbaseCdpConfigurationInput> =
  s.object<CoinbaseCdpConfigurationInput>(
    {
      apiKeyId: s.string(),
      apiKeySecret: s.optional(s.string()),
      apiKeySecretSource: s.optional(s.lazy(() => apiKeySecretSourceSchema)),
      apiKeySecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      walletSecret: s.optional(s.string()),
      walletSecretSource: s.optional(s.lazy(() => walletSecretSourceSchema)),
      walletSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
    },
    { additionalProperties: s.json() },
  );
