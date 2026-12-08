import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkedAccountSchema, type LinkedAccount } from "./linked-account.js";
import { networkSchema, type Network } from "./network.js";

export type EmbeddedCryptoWallet = {
  /**
   * The blockchain network for this embedded crypto wallet. Supported networks: ETHEREUM, SOLANA.
   */
  network: Network;
  /**
   * List of linked accounts linked to this wallet. Each represents a way the end user can
   * authenticate to this wallet.
   */
  linkedAccounts: LinkedAccount[];
  /** The wallet address on the specified blockchain network. */
  walletAddress?: string;
  /**
   * URL for the end user to complete a provider-specific action such as wallet linking or
   * onboarding.
   */
  redirectUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedCryptoWalletSchema: Schema<EmbeddedCryptoWallet> = s.object<EmbeddedCryptoWallet>(
  {
    network: networkSchema,
    linkedAccounts: s.array(s.lazy(() => linkedAccountSchema)),
    walletAddress: s.optional(s.string()),
    redirectUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
