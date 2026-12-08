import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MppPaymentInput = {
  /** The MPP protocol version, for example "1" or "2". */
  version: string;
  /**
   * The raw WWW-Authenticate: Payment header value from the 402 response, passed verbatim. Provide
   * exactly one entry. The service uses this value to generate the payment credential.
   */
  wwwAuthenticateHeaders: string[];
  /**
   * Authorizes the service to sign a payment whose blockchain network (gas) fees are charged to
   * your wallet, on top of the payment amount. The challenge indicates who sponsors the network
   * fees. When the challenge does not sponsor them, the service signs the payment only if this
   * field is true. Otherwise it returns a validation error, so you can decide whether to pay the
   * fees or obtain a challenge that sponsors them. Optional. When omitted or false, you decline to
   * pay network fees. This field has no effect on challenges that already sponsor the fees.
   */
  buyerPaysGasFees?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppPaymentInputSchema: Schema<MppPaymentInput> = s.object<MppPaymentInput>(
  {
    version: s.string(),
    wwwAuthenticateHeaders: s.array(s.string()),
    buyerPaysGasFees: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
