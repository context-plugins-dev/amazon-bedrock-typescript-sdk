import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Authorization status. */
export const AuthorizationStatus = {
  Authorized: "AUTHORIZED",
  NotAuthorized: "NOT_AUTHORIZED",
} as const;
export type AuthorizationStatus =
  | (typeof AuthorizationStatus)[keyof typeof AuthorizationStatus]
  | (string & {});

export const authorizationStatusSchema: EnumSchema<AuthorizationStatus> =
  s.enumOf<AuthorizationStatus>(AuthorizationStatus);
