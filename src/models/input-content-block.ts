import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputContentBlock = {
  /** The path to the input content. */
  path: string;
  /** The text input content. */
  text?: string;
  /** The binary input content. */
  blob?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputContentBlockSchema: Schema<InputContentBlock> = s.object<InputContentBlock>(
  {
    path: s.string(),
    text: s.optional(s.string()),
    blob: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
