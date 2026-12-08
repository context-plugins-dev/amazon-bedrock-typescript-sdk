import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkedAccountEmail = {
  /** The email address used for the linked account. Must be a valid email format. */
  emailAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountEmailSchema: Schema<LinkedAccountEmail> = s.object<LinkedAccountEmail>(
  {
    emailAddress: s.string(),
  },
  { additionalProperties: s.json() },
);
