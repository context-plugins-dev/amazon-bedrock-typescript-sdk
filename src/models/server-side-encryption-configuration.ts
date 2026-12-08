import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerSideEncryptionConfiguration = {
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the resource. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSideEncryptionConfigurationSchema: Schema<ServerSideEncryptionConfiguration> =
  s.object<ServerSideEncryptionConfiguration>(
    {
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
