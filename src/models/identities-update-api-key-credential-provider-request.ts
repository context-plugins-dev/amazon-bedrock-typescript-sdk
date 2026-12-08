import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeySecretSourceVariantTuinyoSchema,
  type ApiKeySecretSourceVariantTuinyo,
} from "./api-key-secret-source-variant-tuinyo.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type IdentitiesUpdateApiKeyCredentialProviderRequest = {
  /** The name of the API key credential provider to update. */
  name: string;
  /**
   * The new API key to use for authentication. This value replaces the existing API key and is
   * encrypted and stored securely.
   */
  apiKey?: string;
  apiKeySecretConfig?: SecretReference;
  /**
   * The source type of the API key secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  apiKeySecretSource?: ApiKeySecretSourceVariantTuinyo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesUpdateApiKeyCredentialProviderRequestSchema: Schema<IdentitiesUpdateApiKeyCredentialProviderRequest> =
  s.object<IdentitiesUpdateApiKeyCredentialProviderRequest>(
    {
      name: s.string(),
      apiKey: s.optional(s.string()),
      apiKeySecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      apiKeySecretSource: s.optional(s.lazy(() => apiKeySecretSourceVariantTuinyoSchema)),
    },
    { additionalProperties: s.json() },
  );
