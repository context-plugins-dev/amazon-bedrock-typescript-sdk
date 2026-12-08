import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesDeleteOauth2CredentialProviderRequest = {
  /** The name of the OAuth2 credential provider to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesDeleteOauth2CredentialProviderRequestSchema: Schema<IdentitiesDeleteOauth2CredentialProviderRequest> =
  s.object<IdentitiesDeleteOauth2CredentialProviderRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
