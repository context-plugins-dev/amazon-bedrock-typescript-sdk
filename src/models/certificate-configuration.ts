import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3CertificateConfigurationSchema,
  type S3CertificateConfiguration,
} from "./s3-certificate-configuration.js";
import {
  secretsManagerCertificateConfigurationSchema,
  type SecretsManagerCertificateConfiguration,
} from "./secrets-manager-certificate-configuration.js";

/** Exactly one member is set. */
export type CertificateConfiguration = {
  s3?: S3CertificateConfiguration;
  secretsManager?: SecretsManagerCertificateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateConfigurationSchema: Schema<CertificateConfiguration> =
  s.object<CertificateConfiguration>(
    {
      s3: s.optional(s.lazy(() => s3CertificateConfigurationSchema)),
      secretsManager: s.optional(s.lazy(() => secretsManagerCertificateConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
