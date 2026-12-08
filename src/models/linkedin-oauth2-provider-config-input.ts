import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretSourceVariantNfmcouSchema,
  type ClientSecretSourceVariantNfmcou,
} from "./client-secret-source-variant-nfmcou.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type LinkedinOauth2ProviderConfigInput = {
  /**
   * The client ID for the LinkedIn OAuth2 provider. This identifier is assigned by LinkedIn when
   * you register your application.
   */
  clientId: string;
  /**
   * The client secret for the LinkedIn OAuth2 provider. This secret is assigned by LinkedIn and
   * used along with the client ID to authenticate your application.
   */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantNfmcou;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedinOauth2ProviderConfigInputSchema: Schema<LinkedinOauth2ProviderConfigInput> =
  s.object<LinkedinOauth2ProviderConfigInput>(
    {
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantNfmcouSchema)),
    },
    { additionalProperties: s.json() },
  );
