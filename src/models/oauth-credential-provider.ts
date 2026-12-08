import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantTypeSchema, type GrantType } from "./grant-type.js";

export type OAuthCredentialProvider = {
  /** The ARN of the OAuth 2.0 credential provider in AgentCore Identity. */
  providerArn: string;
  /** The OAuth 2.0 scopes to request when obtaining an access token. */
  scopes: string[];
  /** Additional custom parameters to include in the OAuth 2.0 token request. */
  customParameters?: Record<string, string>;
  /** The OAuth 2.0 grant type to use for authentication. */
  grantType?: GrantType;
  /** The default return URL for the OAuth 2.0 authorization flow. */
  defaultReturnUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuthCredentialProviderSchema: Schema<OAuthCredentialProvider> =
  s.object<OAuthCredentialProvider>(
    {
      providerArn: s.string(),
      scopes: s.array(s.string()),
      customParameters: s.optional(s.record(s.string(), s.string())),
      grantType: s.optional(s.lazy(() => grantTypeSchema)),
      defaultReturnUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
