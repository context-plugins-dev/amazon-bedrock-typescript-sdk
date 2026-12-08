import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentTokenRequestInputSchema,
  type PaymentTokenRequestInput,
} from "./payment-token-request-input.js";

export type IdentitiesPaymentTokenRequest = {
  /** Workload access token for authorization. */
  workloadIdentityToken: string;
  /** Name of the payment credential provider to use. */
  resourceCredentialProviderName: string;
  /** Exactly one member is set. */
  paymentTokenRequest: PaymentTokenRequestInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesPaymentTokenRequestSchema: Schema<IdentitiesPaymentTokenRequest> =
  s.object<IdentitiesPaymentTokenRequest>(
    {
      workloadIdentityToken: s.string(),
      resourceCredentialProviderName: s.string(),
      paymentTokenRequest: paymentTokenRequestInputSchema,
    },
    { additionalProperties: s.json() },
  );
