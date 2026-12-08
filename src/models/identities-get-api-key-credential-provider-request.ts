import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetApiKeyCredentialProviderRequest = {
  /** The name of the API key credential provider to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetApiKeyCredentialProviderRequestSchema: Schema<IdentitiesGetApiKeyCredentialProviderRequest> =
  s.object<IdentitiesGetApiKeyCredentialProviderRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
