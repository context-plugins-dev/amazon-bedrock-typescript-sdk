import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretReference = {
  /** The ID of the Amazon Web Services Secrets Manager secret that stores the secret value. */
  secretId: string;
  /**
   * The JSON key used to extract the secret value from the Amazon Web Services Secrets Manager
   * secret.
   */
  jsonKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretReferenceSchema: Schema<SecretReference> = s.object<SecretReference>(
  {
    secretId: s.string(),
    jsonKey: s.string(),
  },
  { additionalProperties: s.json() },
);
