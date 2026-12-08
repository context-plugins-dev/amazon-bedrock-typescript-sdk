import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the session you updated. */
export const SessionStatusUpdateSessionResponse = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Ended: "ENDED",
} as const;
export type SessionStatusUpdateSessionResponse =
  | (typeof SessionStatusUpdateSessionResponse)[keyof typeof SessionStatusUpdateSessionResponse]
  | (string & {});

export const sessionStatusUpdateSessionResponseSchema: EnumSchema<SessionStatusUpdateSessionResponse> =
  s.enumOf<SessionStatusUpdateSessionResponse>(SessionStatusUpdateSessionResponse);
