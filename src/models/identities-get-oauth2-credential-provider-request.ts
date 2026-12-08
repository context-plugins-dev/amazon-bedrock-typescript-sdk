import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetOauth2CredentialProviderRequest = {
  /** The name of the OAuth2 credential provider to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetOauth2CredentialProviderRequestSchema: Schema<IdentitiesGetOauth2CredentialProviderRequest> =
  s.object<IdentitiesGetOauth2CredentialProviderRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
