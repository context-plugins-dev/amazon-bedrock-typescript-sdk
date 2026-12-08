import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionConfiguration = {
  kmsKeyId: string;
  kmsEncryptionContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      kmsKeyId: s.string(),
      kmsEncryptionContext: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
