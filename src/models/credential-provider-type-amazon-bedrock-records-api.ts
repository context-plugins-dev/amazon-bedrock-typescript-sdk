import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of credential provider. OAUTH - OAuth-based authentication. IAM - Amazon Web Services
 * IAM-based authentication using SigV4 signing.
 */
export const CredentialProviderTypeAmazonBedrockRecordsApi = {
  Oauth: "OAUTH",
  Iam: "IAM",
} as const;
export type CredentialProviderTypeAmazonBedrockRecordsApi =
  | (typeof CredentialProviderTypeAmazonBedrockRecordsApi)[keyof typeof CredentialProviderTypeAmazonBedrockRecordsApi]
  | (string & {});

export const credentialProviderTypeAmazonBedrockRecordsApiSchema: EnumSchema<CredentialProviderTypeAmazonBedrockRecordsApi> =
  s.enumOf<CredentialProviderTypeAmazonBedrockRecordsApi>(CredentialProviderTypeAmazonBedrockRecordsApi);
