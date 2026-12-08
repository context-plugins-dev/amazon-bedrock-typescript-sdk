import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionStatusSchema, type SessionStatus } from "./session-status.js";

export type GetResourceOauth2TokenResponse = {
  /**
   * The URL to initiate the authorization process, provided when the access token requires user
   * authorization.
   */
  authorizationUrl?: string;
  /** The OAuth 2.0 access token to use. */
  accessToken?: string;
  /**
   * Unique identifier for the user's authorization session for retrieving OAuth2 tokens. This
   * matches the sessionId from the request and can be used to track the session state.
   */
  sessionUri?: string;
  /**
   * Status indicating whether the user's authorization session is in progress or has failed. This
   * helps determine the next steps in the OAuth2 authentication flow.
   */
  sessionStatus?: SessionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceOauth2TokenResponseSchema: Schema<GetResourceOauth2TokenResponse> =
  s.object<GetResourceOauth2TokenResponse>(
    {
      authorizationUrl: s.optional(s.string()),
      accessToken: s.optional(s.string()),
      sessionUri: s.optional(s.string()),
      sessionStatus: s.optional(s.lazy(() => sessionStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
