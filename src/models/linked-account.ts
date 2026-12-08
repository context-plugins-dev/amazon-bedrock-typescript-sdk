import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linkedAccountDeveloperJwtSchema,
  type LinkedAccountDeveloperJwt,
} from "./linked-account-developer-jwt.js";
import { linkedAccountEmailSchema, type LinkedAccountEmail } from "./linked-account-email.js";
import { linkedAccountOAuth2Schema, type LinkedAccountOAuth2 } from "./linked-account-oauth2.js";
import { linkedAccountSmsSchema, type LinkedAccountSms } from "./linked-account-sms.js";

/** Exactly one member is set. */
export type LinkedAccount = {
  email?: LinkedAccountEmail;
  sms?: LinkedAccountSms;
  developerJwt?: LinkedAccountDeveloperJwt;
  /** Exactly one member is set. */
  oAuth2?: LinkedAccountOAuth2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountSchema: Schema<LinkedAccount> = s.object<LinkedAccount>(
  {
    email: s.optional(s.lazy(() => linkedAccountEmailSchema)),
    sms: s.optional(s.lazy(() => linkedAccountSmsSchema)),
    developerJwt: s.optional(s.lazy(() => linkedAccountDeveloperJwtSchema)),
    oAuth2: s.optional(s.lazy(() => linkedAccountOAuth2Schema)),
  },
  { additionalProperties: s.json() },
);
