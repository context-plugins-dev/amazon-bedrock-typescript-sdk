import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secretsManagerLocationSchema, type SecretsManagerLocation } from "./secrets-manager-location.js";

/** Exactly one member is set. */
export type CertificateLocation = {
  secretsManager?: SecretsManagerLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateLocationSchema: Schema<CertificateLocation> = s.object<CertificateLocation>(
  {
    secretsManager: s.optional(s.lazy(() => secretsManagerLocationSchema)),
  },
  { additionalProperties: s.json() },
);
