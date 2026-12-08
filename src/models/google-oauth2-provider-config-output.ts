import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oauth2DiscoverySchema, type Oauth2Discovery } from "./oauth2-discovery.js";

export type GoogleOauth2ProviderConfigOutput = {
  /** Exactly one member is set. */
  oauthDiscovery: Oauth2Discovery;
  /** The client ID for the Google OAuth2 provider. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleOauth2ProviderConfigOutputSchema: Schema<GoogleOauth2ProviderConfigOutput> =
  s.object<GoogleOauth2ProviderConfigOutput>(
    {
      oauthDiscovery: oauth2DiscoverySchema,
      clientId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
