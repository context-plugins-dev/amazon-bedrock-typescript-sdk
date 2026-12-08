import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2AuthorizationDataSchema, type OAuth2AuthorizationData } from "./oauth2-authorization-data.js";

/** Exactly one member is set. */
export type AuthorizationData = {
  oauth2?: OAuth2AuthorizationData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationDataSchema: Schema<AuthorizationData> = s.object<AuthorizationData>(
  {
    oauth2: s.optional(s.lazy(() => oAuth2AuthorizationDataSchema)),
  },
  { additionalProperties: s.json() },
);
