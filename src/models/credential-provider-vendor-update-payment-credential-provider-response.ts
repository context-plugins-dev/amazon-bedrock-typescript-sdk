import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor type for the updated payment credential provider. */
export const CredentialProviderVendorUpdatePaymentCredentialProviderResponse = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type CredentialProviderVendorUpdatePaymentCredentialProviderResponse =
  | (typeof CredentialProviderVendorUpdatePaymentCredentialProviderResponse)[keyof typeof CredentialProviderVendorUpdatePaymentCredentialProviderResponse]
  | (string & {});

export const credentialProviderVendorUpdatePaymentCredentialProviderResponseSchema: EnumSchema<CredentialProviderVendorUpdatePaymentCredentialProviderResponse> =
  s.enumOf<CredentialProviderVendorUpdatePaymentCredentialProviderResponse>(
    CredentialProviderVendorUpdatePaymentCredentialProviderResponse,
  );
