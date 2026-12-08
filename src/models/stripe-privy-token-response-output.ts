import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StripePrivyTokenResponseOutput = {
  /**
   * Base64-encoded ECDSA P-256 authorization signature (only present when
   * includeAuthorizationSignature is true).
   */
  authorizationSignature?: string;
  /** Unix timestamp in milliseconds when the authorization signature expires. */
  requestExpiry?: number;
  /** The Privy app ID for the privy-app-id header. */
  appId: string;
  /** Base64-encoded Basic Auth token (appId:appSecret) for the Authorization header. */
  basicAuthToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripePrivyTokenResponseOutputSchema: Schema<StripePrivyTokenResponseOutput> =
  s.object<StripePrivyTokenResponseOutput>(
    {
      authorizationSignature: s.optional(s.string()),
      requestExpiry: s.optional(s.int()),
      appId: s.string(),
      basicAuthToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
