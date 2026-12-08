import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MppPaymentOutput = {
  /** The MPP protocol version, for example "1" or "2". */
  version: string;
  /**
   * The id of the challenge that was paid, echoed from the input challenge so you can correlate the
   * result without decoding the credential.
   */
  selectedPaymentId: string;
  /**
   * Ready-to-send value for the Authorization header, in the form "Payment
   * &lt;base64url-token&gt;". Attach this header and retry the original request. To inspect the
   * full credential, base64url-decode the token.
   */
  paymentCredential: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppPaymentOutputSchema: Schema<MppPaymentOutput> = s.object<MppPaymentOutput>(
  {
    version: s.string(),
    selectedPaymentId: s.string(),
    paymentCredential: s.string(),
  },
  { additionalProperties: s.json() },
);
