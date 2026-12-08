import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the session. */
export const SessionStatusAmazonBedrockSessionsApi = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Ended: "ENDED",
} as const;
export type SessionStatusAmazonBedrockSessionsApi =
  | (typeof SessionStatusAmazonBedrockSessionsApi)[keyof typeof SessionStatusAmazonBedrockSessionsApi]
  | (string & {});

export const sessionStatusAmazonBedrockSessionsApiSchema: EnumSchema<SessionStatusAmazonBedrockSessionsApi> =
  s.enumOf<SessionStatusAmazonBedrockSessionsApi>(SessionStatusAmazonBedrockSessionsApi);
