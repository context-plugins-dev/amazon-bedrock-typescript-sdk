import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Oauth2AuthorizationServerMetadata = {
  /** The issuer URL for the OAuth2 authorization server. */
  issuer: string;
  /** The authorization endpoint URL for the OAuth2 authorization server. */
  authorizationEndpoint: string;
  /** The token endpoint URL for the OAuth2 authorization server. */
  tokenEndpoint: string;
  /** The supported response types for the OAuth2 authorization server. */
  responseTypes?: string[];
  /**
   * The authentication methods supported by the token endpoint. This specifies how clients can
   * authenticate when requesting tokens from the authorization server.
   */
  tokenEndpointAuthMethods?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oauth2AuthorizationServerMetadataSchema: Schema<Oauth2AuthorizationServerMetadata> =
  s.object<Oauth2AuthorizationServerMetadata>(
    {
      issuer: s.string(),
      authorizationEndpoint: s.string(),
      tokenEndpoint: s.string(),
      responseTypes: s.optional(s.array(s.string())),
      tokenEndpointAuthMethods: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
