import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestMethodSchema, type RequestMethod } from "./request-method.js";

export type CoinbaseCdpTokenRequestInput = {
  /** The HTTP method for the payment API request. */
  requestMethod: RequestMethod;
  /** The host for the payment API request. Defaults to "api.cdp.coinbase.com". */
  requestHost?: string;
  /** The path of the payment API request. */
  requestPath: string;
  /** Set to true for wallet write operations (requires walletSecret configured). */
  includeWalletAuthToken?: boolean;
  /** Request body JSON — used to generate wallet auth JWT. */
  requestBody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinbaseCdpTokenRequestInputSchema: Schema<CoinbaseCdpTokenRequestInput> =
  s.object<CoinbaseCdpTokenRequestInput>(
    {
      requestMethod: requestMethodSchema,
      requestHost: s.optional(s.string()),
      requestPath: s.string(),
      includeWalletAuthToken: s.optional(s.boolean()),
      requestBody: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
