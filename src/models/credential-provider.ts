import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlIamCredentialProviderSchema,
  type BedrockAgentcoreControlIamCredentialProvider,
} from "./bedrock-agentcore-control-iam-credential-provider.js";
import {
  bedrockAgentcoreControlOAuthCredentialProviderSchema,
  type BedrockAgentcoreControlOAuthCredentialProvider,
} from "./bedrock-agentcore-control-oauth-credential-provider.js";
import {
  gatewayApiKeyCredentialProviderSchema,
  type GatewayApiKeyCredentialProvider,
} from "./gateway-api-key-credential-provider.js";

/** Exactly one member is set. */
export type CredentialProvider = {
  oauthCredentialProvider?: BedrockAgentcoreControlOAuthCredentialProvider;
  apiKeyCredentialProvider?: GatewayApiKeyCredentialProvider;
  iamCredentialProvider?: BedrockAgentcoreControlIamCredentialProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialProviderSchema: Schema<CredentialProvider> = s.object<CredentialProvider>(
  {
    oauthCredentialProvider: s.optional(s.lazy(() => bedrockAgentcoreControlOAuthCredentialProviderSchema)),
    apiKeyCredentialProvider: s.optional(s.lazy(() => gatewayApiKeyCredentialProviderSchema)),
    iamCredentialProvider: s.optional(s.lazy(() => bedrockAgentcoreControlIamCredentialProviderSchema)),
  },
  { additionalProperties: s.json() },
);
