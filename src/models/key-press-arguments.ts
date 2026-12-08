import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyPressArguments = {
  /** The key name to press (for example, enter, tab, escape). */
  key: string;
  /** The number of times to press the key. Valid range: 1–100. Defaults to 1. */
  presses?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyPressArgumentsSchema: Schema<KeyPressArguments> = s.object<KeyPressArguments>(
  {
    key: s.string(),
    presses: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
