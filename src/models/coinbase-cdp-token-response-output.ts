import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoinbaseCdpTokenResponseOutput = {
  /** Bearer Token for Authorization header. */
  bearerToken: string;
  /** Wallet Auth Token for X-Wallet-Auth header. */
  walletAuthToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinbaseCdpTokenResponseOutputSchema: Schema<CoinbaseCdpTokenResponseOutput> =
  s.object<CoinbaseCdpTokenResponseOutput>(
    {
      bearerToken: s.string(),
      walletAuthToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
