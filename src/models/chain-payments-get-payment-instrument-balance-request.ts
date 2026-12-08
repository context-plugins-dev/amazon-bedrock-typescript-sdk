import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The specific blockchain chain to query balance on. Required because balances are chain-specific.
 */
export const ChainPaymentsGetPaymentInstrumentBalanceRequest = {
  Base: "BASE",
  BaseSepolia: "BASE_SEPOLIA",
  Ethereum: "ETHEREUM",
  Solana: "SOLANA",
  SolanaDevnet: "SOLANA_DEVNET",
} as const;
export type ChainPaymentsGetPaymentInstrumentBalanceRequest =
  | (typeof ChainPaymentsGetPaymentInstrumentBalanceRequest)[keyof typeof ChainPaymentsGetPaymentInstrumentBalanceRequest]
  | (string & {});

export const chainPaymentsGetPaymentInstrumentBalanceRequestSchema: EnumSchema<ChainPaymentsGetPaymentInstrumentBalanceRequest> =
  s.enumOf<ChainPaymentsGetPaymentInstrumentBalanceRequest>(ChainPaymentsGetPaymentInstrumentBalanceRequest);
