import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor type for the payment credential provider. */
export const CredentialProviderVendorVariantIkiorh = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type CredentialProviderVendorVariantIkiorh =
  | (typeof CredentialProviderVendorVariantIkiorh)[keyof typeof CredentialProviderVendorVariantIkiorh]
  | (string & {});

export const credentialProviderVendorVariantIkiorhSchema: EnumSchema<CredentialProviderVendorVariantIkiorh> =
  s.enumOf<CredentialProviderVendorVariantIkiorh>(CredentialProviderVendorVariantIkiorh);
