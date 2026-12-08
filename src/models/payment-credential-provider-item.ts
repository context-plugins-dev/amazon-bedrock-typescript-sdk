import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorVariantIkiorhSchema,
  type CredentialProviderVendorVariantIkiorh,
} from "./credential-provider-vendor-variant-ikiorh.js";

export type PaymentCredentialProviderItem = {
  /** The name of the payment credential provider. */
  name: string;
  /** The vendor type for the payment credential provider. */
  credentialProviderVendor: CredentialProviderVendorVariantIkiorh;
  /** The Amazon Resource Name (ARN) of the payment credential provider. */
  credentialProviderArn: string;
  /** The timestamp when the payment credential provider was created. */
  createdTime: string;
  /** The timestamp when the payment credential provider was last updated. */
  lastUpdatedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentCredentialProviderItemSchema: Schema<PaymentCredentialProviderItem> =
  s.object<PaymentCredentialProviderItem>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorVariantIkiorhSchema,
      credentialProviderArn: s.string(),
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
