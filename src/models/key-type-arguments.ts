import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyTypeArguments = {
  /** The text string to type. Maximum length: 10,000 characters. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyTypeArgumentsSchema: Schema<KeyTypeArguments> = s.object<KeyTypeArguments>(
  {
    text: s.string(),
  },
  { additionalProperties: s.json() },
);
