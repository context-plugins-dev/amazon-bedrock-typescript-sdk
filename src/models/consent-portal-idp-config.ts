import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConsentPortalIdpConfig = {
  /**
   * The Amazon Resource Name (ARN) of the OAuth2 credential provider used to authenticate end users
   * to the consent portal.
   */
  credentialProviderArn: string;
  /** The OAuth2 scopes that the consent portal requests when authenticating end users. */
  scopes: string[];
  /**
   * The audience value that the consent portal includes when requesting tokens from the identity
   * provider.
   */
  audience?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consentPortalIdpConfigSchema: Schema<ConsentPortalIdpConfig> = s.object<ConsentPortalIdpConfig>(
  {
    credentialProviderArn: s.string(),
    scopes: s.array(s.string()),
    audience: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
