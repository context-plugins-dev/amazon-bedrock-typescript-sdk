import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registryRecordIamCredentialProviderSchema,
  type RegistryRecordIamCredentialProvider,
} from "./registry-record-iam-credential-provider.js";
import {
  registryRecordOAuthCredentialProviderSchema,
  type RegistryRecordOAuthCredentialProvider,
} from "./registry-record-oauth-credential-provider.js";

/** Exactly one member is set. */
export type RegistryRecordCredentialProviderUnion = {
  oauthCredentialProvider?: RegistryRecordOAuthCredentialProvider;
  iamCredentialProvider?: RegistryRecordIamCredentialProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordCredentialProviderUnionSchema: Schema<RegistryRecordCredentialProviderUnion> =
  s.object<RegistryRecordCredentialProviderUnion>(
    {
      oauthCredentialProvider: s.optional(s.lazy(() => registryRecordOAuthCredentialProviderSchema)),
      iamCredentialProvider: s.optional(s.lazy(() => registryRecordIamCredentialProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
