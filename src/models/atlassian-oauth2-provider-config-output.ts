import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oauth2DiscoverySchema, type Oauth2Discovery } from "./oauth2-discovery.js";

export type AtlassianOauth2ProviderConfigOutput = {
  /** Exactly one member is set. */
  oauthDiscovery: Oauth2Discovery;
  /** The client ID for the Atlassian OAuth2 provider. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atlassianOauth2ProviderConfigOutputSchema: Schema<AtlassianOauth2ProviderConfigOutput> =
  s.object<AtlassianOauth2ProviderConfigOutput>(
    {
      oauthDiscovery: oauth2DiscoverySchema,
      clientId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
