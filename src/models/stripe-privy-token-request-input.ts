import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StripePrivyTokenRequestInput = {
  /** The host for the Privy API request. Defaults to "api.privy.io". */
  requestHost?: string;
  /** The path of the Stripe Privy API request. */
  requestPath: string;
  /** Request body JSON for the Privy API call. */
  requestBody: string;
  /** Set to true to generate privy-authorization-signature. */
  includeAuthorizationSignature?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripePrivyTokenRequestInputSchema: Schema<StripePrivyTokenRequestInput> =
  s.object<StripePrivyTokenRequestInput>(
    {
      requestHost: s.optional(s.string()),
      requestPath: s.string(),
      requestBody: s.string(),
      includeAuthorizationSignature: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
