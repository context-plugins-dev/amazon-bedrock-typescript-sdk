import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grantTypeAmazonBedrockOperationsApiSchema,
  type GrantTypeAmazonBedrockOperationsApi,
} from "./grant-type-amazon-bedrock-operations-api.js";

export type BedrockAgentcoreControlOAuthCredentialProvider = {
  /**
   * The Amazon Resource Name (ARN) of the OAuth credential provider. This ARN identifies the
   * provider in Amazon Web Services.
   */
  providerArn: string;
  /**
   * The OAuth scopes for the credential provider. These scopes define the level of access requested
   * from the OAuth provider.
   */
  scopes: string[];
  /**
   * The custom parameters for the OAuth credential provider. These parameters provide additional
   * configuration for the OAuth authentication process.
   */
  customParameters?: Record<string, string>;
  /**
   * Specifies the kind of credentials to use for authorization: CLIENT_CREDENTIALS - Authorization
   * with a client ID and secret. AUTHORIZATION_CODE - Authorization with a token that is specific
   * to an individual end user. TOKEN_EXCHANGE - Authorization using on-behalf-of token exchange. An
   * inbound user token is exchanged for a downstream access token scoped to the target audience.
   */
  grantType?: GrantTypeAmazonBedrockOperationsApi;
  /**
   * The URL where the end user's browser is redirected after obtaining the authorization code.
   * Generally points to the customer's application.
   */
  defaultReturnUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlOAuthCredentialProviderSchema: Schema<BedrockAgentcoreControlOAuthCredentialProvider> =
  s.object<BedrockAgentcoreControlOAuthCredentialProvider>(
    {
      providerArn: s.string(),
      scopes: s.array(s.string()),
      customParameters: s.optional(s.record(s.string(), s.string())),
      grantType: s.optional(s.lazy(() => grantTypeAmazonBedrockOperationsApiSchema)),
      defaultReturnUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
