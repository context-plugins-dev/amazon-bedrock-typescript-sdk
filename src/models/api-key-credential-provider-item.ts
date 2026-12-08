import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKeyCredentialProviderItem = {
  /** The name of the API key credential provider. */
  name: string;
  /** The Amazon Resource Name (ARN) of the API key credential provider. */
  credentialProviderArn: string;
  /** The timestamp when the API key credential provider was created. */
  createdTime: string;
  /** The timestamp when the API key credential provider was last updated. */
  lastUpdatedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeyCredentialProviderItemSchema: Schema<ApiKeyCredentialProviderItem> =
  s.object<ApiKeyCredentialProviderItem>(
    {
      name: s.string(),
      credentialProviderArn: s.string(),
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
