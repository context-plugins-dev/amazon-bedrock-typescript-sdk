import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor type for the payment credential provider (e.g., CoinbaseCDP, StripePrivy). */
export const CredentialProviderVendorVariantJwchpm = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type CredentialProviderVendorVariantJwchpm =
  | (typeof CredentialProviderVendorVariantJwchpm)[keyof typeof CredentialProviderVendorVariantJwchpm]
  | (string & {});

export const credentialProviderVendorVariantJwchpmSchema: EnumSchema<CredentialProviderVendorVariantJwchpm> =
  s.enumOf<CredentialProviderVendorVariantJwchpm>(CredentialProviderVendorVariantJwchpm);
