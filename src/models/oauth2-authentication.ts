import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OAuth2Authentication = {
  /**
   * The subject (sub) claim from the OAuth2 provider. Uniquely identifies the user at the provider.
   */
  sub: string;
  /** The email address from the OAuth2 provider. */
  emailAddress?: string;
  /** The user's name from the OAuth2 provider. */
  name?: string;
  /** The username from the OAuth2 provider. */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2AuthenticationSchema: Schema<OAuth2Authentication> = s.object<OAuth2Authentication>(
  {
    sub: s.string(),
    emailAddress: s.optional(s.string()),
    name: s.optional(s.string()),
    username: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
