import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateLocationSchema, type CertificateLocation } from "./certificate-location.js";

export type Certificate = {
  /** Exactly one member is set. */
  location: CertificateLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    location: certificateLocationSchema,
  },
  { additionalProperties: s.json() },
);
