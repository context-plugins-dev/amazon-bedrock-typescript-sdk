import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The blockchain network for this embedded crypto wallet. Supported networks: ETHEREUM, SOLANA. */
export const Network = {
  Ethereum: "ETHEREUM",
  Solana: "SOLANA",
} as const;
export type Network = (typeof Network)[keyof typeof Network] | (string & {});

export const networkSchema: EnumSchema<Network> = s.enumOf<Network>(Network);
