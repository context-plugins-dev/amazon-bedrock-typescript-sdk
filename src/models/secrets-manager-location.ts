import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerLocation = {
  /** The ARN of the Amazon Web Services Secrets Manager secret containing the certificate. */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerLocationSchema: Schema<SecretsManagerLocation> = s.object<SecretsManagerLocation>(
  {
    secretArn: s.string(),
  },
  { additionalProperties: s.json() },
);
