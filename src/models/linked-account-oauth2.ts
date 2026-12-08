import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2AuthenticationSchema, type OAuth2Authentication } from "./oauth2-authentication.js";

/** Exactly one member is set. */
export type LinkedAccountOAuth2 = {
  google?: OAuth2Authentication;
  apple?: OAuth2Authentication;
  x?: OAuth2Authentication;
  telegram?: OAuth2Authentication;
  github?: OAuth2Authentication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountOAuth2Schema: Schema<LinkedAccountOAuth2> = s.object<LinkedAccountOAuth2>(
  {
    google: s.optional(s.lazy(() => oAuth2AuthenticationSchema)),
    apple: s.optional(s.lazy(() => oAuth2AuthenticationSchema)),
    x: s.optional(s.lazy(() => oAuth2AuthenticationSchema)),
    telegram: s.optional(s.lazy(() => oAuth2AuthenticationSchema)),
    github: s.optional(s.lazy(() => oAuth2AuthenticationSchema)),
  },
  { additionalProperties: s.json() },
);
