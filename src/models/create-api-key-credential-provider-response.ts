import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeySecretSourceVariantTboouxSchema,
  type ApiKeySecretSourceVariantTbooux,
} from "./api-key-secret-source-variant-tbooux.js";
import { secretSchema, type Secret } from "./secret.js";

export type CreateApiKeyCredentialProviderResponse = {
  apiKeySecretArn: Secret;
  /**
   * The JSON key used to extract the API key value from the Amazon Web Services Secrets Manager
   * secret.
   */
  apiKeySecretJsonKey?: string;
  /**
   * The source type of the API key secret. Either MANAGED if the secret is managed by the service,
   * or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  apiKeySecretSource?: ApiKeySecretSourceVariantTbooux;
  /** The name of the created API key credential provider. */
  name: string;
  /** The Amazon Resource Name (ARN) of the created API key credential provider. */
  credentialProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApiKeyCredentialProviderResponseSchema: Schema<CreateApiKeyCredentialProviderResponse> =
  s.object<CreateApiKeyCredentialProviderResponse>(
    {
      apiKeySecretArn: secretSchema,
      apiKeySecretJsonKey: s.optional(s.string()),
      apiKeySecretSource: s.optional(s.lazy(() => apiKeySecretSourceVariantTboouxSchema)),
      name: s.string(),
      credentialProviderArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
