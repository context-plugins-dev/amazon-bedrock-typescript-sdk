import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oauth2DiscoverySchema, type Oauth2Discovery } from "./oauth2-discovery.js";

export type SalesforceOauth2ProviderConfigOutput = {
  /** Exactly one member is set. */
  oauthDiscovery: Oauth2Discovery;
  /** The client ID for the Salesforce OAuth2 provider. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceOauth2ProviderConfigOutputSchema: Schema<SalesforceOauth2ProviderConfigOutput> =
  s.object<SalesforceOauth2ProviderConfigOutput>(
    {
      oauthDiscovery: oauth2DiscoverySchema,
      clientId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
