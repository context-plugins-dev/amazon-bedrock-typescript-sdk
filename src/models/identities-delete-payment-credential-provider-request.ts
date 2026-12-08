import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesDeletePaymentCredentialProviderRequest = {
  /** The name of the payment credential provider to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesDeletePaymentCredentialProviderRequestSchema: Schema<IdentitiesDeletePaymentCredentialProviderRequest> =
  s.object<IdentitiesDeletePaymentCredentialProviderRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
