import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentCredentialProviderItemSchema,
  type PaymentCredentialProviderItem,
} from "./payment-credential-provider-item.js";

export type ListPaymentCredentialProvidersResponse = {
  /** The list of payment credential providers. */
  credentialProviders: PaymentCredentialProviderItem[];
  /** Pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPaymentCredentialProvidersResponseSchema: Schema<ListPaymentCredentialProvidersResponse> =
  s.object<ListPaymentCredentialProvidersResponse>(
    {
      credentialProviders: s.array(s.lazy(() => paymentCredentialProviderItemSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
