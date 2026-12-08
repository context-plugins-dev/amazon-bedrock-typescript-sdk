import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor type for the created payment credential provider. */
export const CredentialProviderVendor = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type CredentialProviderVendor =
  | (typeof CredentialProviderVendor)[keyof typeof CredentialProviderVendor]
  | (string & {});

export const credentialProviderVendorSchema: EnumSchema<CredentialProviderVendor> =
  s.enumOf<CredentialProviderVendor>(CredentialProviderVendor);
