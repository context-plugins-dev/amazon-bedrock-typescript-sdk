import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkedAccountSms = {
  /** The phone number in E.164 format (e.g., +1234567890). */
  phoneNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountSmsSchema: Schema<LinkedAccountSms> = s.object<LinkedAccountSms>(
  {
    phoneNumber: s.string(),
  },
  { additionalProperties: s.json() },
);
