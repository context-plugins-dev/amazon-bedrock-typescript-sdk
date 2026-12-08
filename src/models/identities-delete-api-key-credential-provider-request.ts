import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesDeleteApiKeyCredentialProviderRequest = {
  /** The name of the API key credential provider to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesDeleteApiKeyCredentialProviderRequestSchema: Schema<IdentitiesDeleteApiKeyCredentialProviderRequest> =
  s.object<IdentitiesDeleteApiKeyCredentialProviderRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
