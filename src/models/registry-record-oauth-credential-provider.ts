import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grantTypeAmazonBedrockRecordsApiSchema,
  type GrantTypeAmazonBedrockRecordsApi,
} from "./grant-type-amazon-bedrock-records-api.js";

export type RegistryRecordOAuthCredentialProvider = {
  /** The Amazon Resource Name (ARN) of the OAuth credential provider resource. */
  providerArn: string;
  /** The OAuth grant type. Currently only CLIENT_CREDENTIALS is supported. */
  grantType?: GrantTypeAmazonBedrockRecordsApi;
  /** The OAuth scopes to request during authentication. */
  scopes?: string[];
  /** Additional custom parameters for the OAuth flow. */
  customParameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordOAuthCredentialProviderSchema: Schema<RegistryRecordOAuthCredentialProvider> =
  s.object<RegistryRecordOAuthCredentialProvider>(
    {
      providerArn: s.string(),
      grantType: s.optional(s.lazy(() => grantTypeAmazonBedrockRecordsApiSchema)),
      scopes: s.optional(s.array(s.string())),
      customParameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
