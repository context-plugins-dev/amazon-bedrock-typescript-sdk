import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockDataAutomationRuntimeEncryptionConfiguration = {
  /** Customer KMS key used for encryption */
  kmsKeyId: string;
  /** KMS encryption context. */
  kmsEncryptionContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeEncryptionConfigurationSchema: Schema<BedrockDataAutomationRuntimeEncryptionConfiguration> =
  s.object<BedrockDataAutomationRuntimeEncryptionConfiguration>(
    {
      kmsKeyId: s.string(),
      kmsEncryptionContext: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
