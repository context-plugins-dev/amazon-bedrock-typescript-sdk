import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OAuth2AuthorizationData = {
  /**
   * The URL to initiate the authorization process. This URL is provided when the OAuth2 access
   * token requires user authorization.
   */
  authorizationUrl: string;
  /**
   * The user identifier associated with the OAuth2 authorization session that is defined by
   * AgentCore Gateway.
   */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2AuthorizationDataSchema: Schema<OAuth2AuthorizationData> =
  s.object<OAuth2AuthorizationData>(
    {
      authorizationUrl: s.string(),
      userId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
