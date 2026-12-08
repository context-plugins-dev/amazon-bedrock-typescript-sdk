import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type UserIdentifier = {
  /**
   * The OAuth2.0 token issued by the user’s identity provider that was used to generate the
   * workload access token
   */
  userToken?: string;
  /** The ID of the user for whom you have retrieved a workload access token for */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentifierSchema: Schema<UserIdentifier> = s.object<UserIdentifier>(
  {
    userToken: s.optional(s.string()),
    userId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
