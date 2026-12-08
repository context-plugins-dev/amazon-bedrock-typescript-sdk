import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsKeySourceType = {
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to sign the JWT client assertion. The key
   * must be an asymmetric key with key usage SIGN_VERIFY and a key spec compatible with the
   * configured signing algorithm.
   */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsKeySourceTypeSchema: Schema<KmsKeySourceType> = s.object<KmsKeySourceType>(
  {
    kmsKeyArn: s.string(),
  },
  { additionalProperties: s.json() },
);
