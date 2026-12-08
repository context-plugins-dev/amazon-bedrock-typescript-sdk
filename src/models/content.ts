import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Content = {
  /** The text content of the memory item. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentSchema: Schema<Content> = s.object<Content>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
