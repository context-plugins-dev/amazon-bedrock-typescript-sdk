import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type KmsConfiguration = {
  /** The type of KMS key (CustomerManagedKey or ServiceManagedKey). */
  keyType: KeyType;
  /** The Amazon Resource Name (ARN) of the KMS key. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsConfigurationSchema: Schema<KmsConfiguration> = s.object<KmsConfiguration>(
  {
    keyType: keyTypeSchema,
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
