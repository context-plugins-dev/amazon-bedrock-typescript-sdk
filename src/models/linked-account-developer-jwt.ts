import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkedAccountDeveloperJwt = {
  /** The key ID (kid) from the JWT header. Identifies which key was used to sign the JWT. */
  kid: string;
  /**
   * The subject (sub) claim from the JWT payload. Identifies the principal that is the subject of
   * the JWT.
   */
  sub: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountDeveloperJwtSchema: Schema<LinkedAccountDeveloperJwt> =
  s.object<LinkedAccountDeveloperJwt>(
    {
      kid: s.string(),
      sub: s.string(),
    },
    { additionalProperties: s.json() },
  );
