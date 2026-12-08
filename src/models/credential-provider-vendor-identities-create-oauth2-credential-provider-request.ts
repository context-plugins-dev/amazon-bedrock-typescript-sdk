import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The vendor of the OAuth2 credential provider. This specifies which OAuth2 implementation to use.
 */
export const CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest = {
  GoogleOauth2: "GoogleOauth2",
  GithubOauth2: "GithubOauth2",
  SlackOauth2: "SlackOauth2",
  SalesforceOauth2: "SalesforceOauth2",
  MicrosoftOauth2: "MicrosoftOauth2",
  CustomOauth2: "CustomOauth2",
  AtlassianOauth2: "AtlassianOauth2",
  LinkedinOauth2: "LinkedinOauth2",
  XOauth2: "XOauth2",
  OktaOauth2: "OktaOauth2",
  OneLoginOauth2: "OneLoginOauth2",
  PingOneOauth2: "PingOneOauth2",
  FacebookOauth2: "FacebookOauth2",
  YandexOauth2: "YandexOauth2",
  RedditOauth2: "RedditOauth2",
  ZoomOauth2: "ZoomOauth2",
  TwitchOauth2: "TwitchOauth2",
  SpotifyOauth2: "SpotifyOauth2",
  DropboxOauth2: "DropboxOauth2",
  NotionOauth2: "NotionOauth2",
  HubspotOauth2: "HubspotOauth2",
  CyberArkOauth2: "CyberArkOauth2",
  FusionAuthOauth2: "FusionAuthOauth2",
  Auth0Oauth2: "Auth0Oauth2",
  CognitoOauth2: "CognitoOauth2",
} as const;
export type CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest =
  | (typeof CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest)[keyof typeof CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest]
  | (string & {});

export const credentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequestSchema: EnumSchema<CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest> =
  s.enumOf<CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest>(
    CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest,
  );
