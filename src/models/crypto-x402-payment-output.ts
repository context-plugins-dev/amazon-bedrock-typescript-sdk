import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CryptoX402PaymentOutput = {
  /** The version of the X402 protocol. */
  version: string;
  /** The X402 payment response payload. */
  payload: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoX402PaymentOutputSchema: Schema<CryptoX402PaymentOutput> =
  s.object<CryptoX402PaymentOutput>(
    {
      version: s.string(),
      payload: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
