import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderTypeAmazonBedrockRecordsApiSchema,
  type CredentialProviderTypeAmazonBedrockRecordsApi,
} from "./credential-provider-type-amazon-bedrock-records-api.js";
import {
  registryRecordCredentialProviderUnionSchema,
  type RegistryRecordCredentialProviderUnion,
} from "./registry-record-credential-provider-union.js";

export type RegistryRecordCredentialProviderConfiguration = {
  /**
   * The type of credential provider. OAUTH - OAuth-based authentication. IAM - Amazon Web Services
   * IAM-based authentication using SigV4 signing.
   */
  credentialProviderType: CredentialProviderTypeAmazonBedrockRecordsApi;
  /** Exactly one member is set. */
  credentialProvider: RegistryRecordCredentialProviderUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordCredentialProviderConfigurationSchema: Schema<RegistryRecordCredentialProviderConfiguration> =
  s.object<RegistryRecordCredentialProviderConfiguration>(
    {
      credentialProviderType: credentialProviderTypeAmazonBedrockRecordsApiSchema,
      credentialProvider: registryRecordCredentialProviderUnionSchema,
    },
    { additionalProperties: s.json() },
  );
