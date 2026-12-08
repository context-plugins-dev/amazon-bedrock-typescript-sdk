import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the session you ended. */
export const SessionStatusEndSessionResponse = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Ended: "ENDED",
} as const;
export type SessionStatusEndSessionResponse =
  | (typeof SessionStatusEndSessionResponse)[keyof typeof SessionStatusEndSessionResponse]
  | (string & {});

export const sessionStatusEndSessionResponseSchema: EnumSchema<SessionStatusEndSessionResponse> =
  s.enumOf<SessionStatusEndSessionResponse>(SessionStatusEndSessionResponse);
