import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsConfigurationSchema, type KmsConfiguration } from "./kms-configuration.js";

export type IdentitiesSetTokenVaultCmkRequest = {
  /** The unique identifier of the token vault to update. */
  tokenVaultId?: string;
  kmsConfiguration: KmsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesSetTokenVaultCmkRequestSchema: Schema<IdentitiesSetTokenVaultCmkRequest> =
  s.object<IdentitiesSetTokenVaultCmkRequest>(
    {
      tokenVaultId: s.optional(s.string()),
      kmsConfiguration: kmsConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
