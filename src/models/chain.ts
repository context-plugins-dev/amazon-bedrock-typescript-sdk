import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The specific blockchain chain. */
export const Chain = {
  Base: "BASE",
  BaseSepolia: "BASE_SEPOLIA",
  Ethereum: "ETHEREUM",
  Solana: "SOLANA",
  SolanaDevnet: "SOLANA_DEVNET",
} as const;
export type Chain = (typeof Chain)[keyof typeof Chain] | (string & {});

export const chainSchema: EnumSchema<Chain> = s.enumOf<Chain>(Chain);
