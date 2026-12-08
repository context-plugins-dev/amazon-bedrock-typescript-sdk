import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The blockchain network family (ETHEREUM or SOLANA). */
export const NetworkTokenBalance = {
  Ethereum: "ETHEREUM",
  Solana: "SOLANA",
} as const;
export type NetworkTokenBalance =
  | (typeof NetworkTokenBalance)[keyof typeof NetworkTokenBalance]
  | (string & {});

export const networkTokenBalanceSchema: EnumSchema<NetworkTokenBalance> =
  s.enumOf<NetworkTokenBalance>(NetworkTokenBalance);
