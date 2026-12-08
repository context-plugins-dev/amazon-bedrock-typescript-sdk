import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chainSchema, type Chain } from "./chain.js";
import { networkTokenBalanceSchema, type NetworkTokenBalance } from "./network-token-balance.js";

export type TokenBalance = {
  /** Raw balance in the smallest denomination (e.g., USDC base units where 1 USDC = 1000000). */
  amount: string;
  /** Number of decimal places for the token (e.g., 6 for USDC). */
  decimals: number;
  /** The supported token for this balance. @default "USDC" */
  token?: "USDC";
  /** The blockchain network family (ETHEREUM or SOLANA). */
  network: NetworkTokenBalance;
  /** The specific blockchain chain. */
  chain: Chain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenBalanceSchema: Schema<TokenBalance> = s.object<TokenBalance>(
  {
    amount: s.string(),
    decimals: s.int(),
    token: s.defaulted(s.literal("USDC"), "USDC"),
    network: networkTokenBalanceSchema,
    chain: chainSchema,
  },
  { additionalProperties: s.json() },
);
