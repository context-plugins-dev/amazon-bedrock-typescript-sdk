import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status indicating whether the user's authorization session is in progress or has failed. This
 * helps determine the next steps in the OAuth2 authentication flow.
 */
export const SessionStatus = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus] | (string & {});

export const sessionStatusSchema: EnumSchema<SessionStatus> = s.enumOf<SessionStatus>(SessionStatus);
