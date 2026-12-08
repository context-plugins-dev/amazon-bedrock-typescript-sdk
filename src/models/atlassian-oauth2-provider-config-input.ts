import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientSecretSourceSchema, type ClientSecretSource } from "./client-secret-source.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type AtlassianOauth2ProviderConfigInput = {
  /**
   * The client ID for the Atlassian OAuth2 provider. This identifier is assigned by Atlassian when
   * you register your application.
   */
  clientId: string;
  /**
   * The client secret for the Atlassian OAuth2 provider. This secret is assigned by Atlassian and
   * used along with the client ID to authenticate your application.
   */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret for the Atlassian OAuth2 provider. Use MANAGED if the
   * secret is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web
   * Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atlassianOauth2ProviderConfigInputSchema: Schema<AtlassianOauth2ProviderConfigInput> =
  s.object<AtlassianOauth2ProviderConfigInput>(
    {
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
