import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerCertificateConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that contains
   * the PEM-encoded certificate.
   */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerCertificateConfigurationSchema: Schema<SecretsManagerCertificateConfiguration> =
  s.object<SecretsManagerCertificateConfiguration>(
    {
      secretArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
