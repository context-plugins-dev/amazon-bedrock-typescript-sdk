import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the wallet secret for the Coinbase Developer Platform. Use MANAGED if the
 * secret is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web
 * Services Secrets Manager.
 */
export const WalletSecretSource = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type WalletSecretSource = (typeof WalletSecretSource)[keyof typeof WalletSecretSource] | (string & {});

export const walletSecretSourceSchema: EnumSchema<WalletSecretSource> =
  s.enumOf<WalletSecretSource>(WalletSecretSource);
