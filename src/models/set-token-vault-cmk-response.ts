import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsConfigurationSchema, type KmsConfiguration } from "./kms-configuration.js";

export type SetTokenVaultCmkResponse = {
  /** The ID of the token vault. */
  tokenVaultId: string;
  kmsConfiguration: KmsConfiguration;
  /** The timestamp when the token vault was last modified. */
  lastModifiedDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTokenVaultCmkResponseSchema: Schema<SetTokenVaultCmkResponse> =
  s.object<SetTokenVaultCmkResponse>(
    {
      tokenVaultId: s.string(),
      kmsConfiguration: kmsConfigurationSchema,
      lastModifiedDate: s.string(),
    },
    { additionalProperties: s.json() },
  );
