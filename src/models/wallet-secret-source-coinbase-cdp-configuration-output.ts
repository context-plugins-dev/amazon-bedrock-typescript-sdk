import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the wallet secret. Either MANAGED if the secret is managed by the service, or
 * EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
 */
export const WalletSecretSourceCoinbaseCdpConfigurationOutput = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type WalletSecretSourceCoinbaseCdpConfigurationOutput =
  | (typeof WalletSecretSourceCoinbaseCdpConfigurationOutput)[keyof typeof WalletSecretSourceCoinbaseCdpConfigurationOutput]
  | (string & {});

export const walletSecretSourceCoinbaseCdpConfigurationOutputSchema: EnumSchema<WalletSecretSourceCoinbaseCdpConfigurationOutput> =
  s.enumOf<WalletSecretSourceCoinbaseCdpConfigurationOutput>(
    WalletSecretSourceCoinbaseCdpConfigurationOutput,
  );
