import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeySecretSourceVariantTuinyoSchema,
  type ApiKeySecretSourceVariantTuinyo,
} from "./api-key-secret-source-variant-tuinyo.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type IdentitiesCreateApiKeyCredentialProviderRequest = {
  /** The name of the API key credential provider. The name must be unique within your account. */
  name: string;
  /** The API key to use for authentication. This value is encrypted and stored securely. */
  apiKey?: string;
  apiKeySecretConfig?: SecretReference;
  /**
   * The source type of the API key secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  apiKeySecretSource?: ApiKeySecretSourceVariantTuinyo;
  /**
   * A map of tag keys and values to assign to the API key credential provider. Tags enable you to
   * categorize your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCreateApiKeyCredentialProviderRequestSchema: Schema<IdentitiesCreateApiKeyCredentialProviderRequest> =
  s.object<IdentitiesCreateApiKeyCredentialProviderRequest>(
    {
      name: s.string(),
      apiKey: s.optional(s.string()),
      apiKeySecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      apiKeySecretSource: s.optional(s.lazy(() => apiKeySecretSourceVariantTuinyoSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
