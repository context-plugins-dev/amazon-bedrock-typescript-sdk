import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userIdentifierSchema, type UserIdentifier } from "./user-identifier.js";

export type IdentitiesCompleteResourceTokenAuthRequest = {
  /** Exactly one member is set. */
  userIdentifier: UserIdentifier;
  /**
   * Unique identifier for the user's authentication session for retrieving OAuth2 tokens. This ID
   * tracks the authorization flow state across multiple requests and responses during the OAuth2
   * authentication process.
   */
  sessionUri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCompleteResourceTokenAuthRequestSchema: Schema<IdentitiesCompleteResourceTokenAuthRequest> =
  s.object<IdentitiesCompleteResourceTokenAuthRequest>(
    {
      userIdentifier: userIdentifierSchema,
      sessionUri: s.string(),
    },
    { additionalProperties: s.json() },
  );
