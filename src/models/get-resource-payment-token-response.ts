import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentTokenResponseOutputSchema,
  type PaymentTokenResponseOutput,
} from "./payment-token-response-output.js";

export type GetResourcePaymentTokenResponse = {
  /** Exactly one member is set. */
  paymentTokenResponse: PaymentTokenResponseOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePaymentTokenResponseSchema: Schema<GetResourcePaymentTokenResponse> =
  s.object<GetResourcePaymentTokenResponse>(
    {
      paymentTokenResponse: paymentTokenResponseOutputSchema,
    },
    { additionalProperties: s.json() },
  );
