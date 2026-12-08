import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlineMemoryContentSchema, type InlineMemoryContent } from "./inline-memory-content.js";

/** Exactly one member is set. */
export type ContentSource = {
  inline?: InlineMemoryContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentSourceSchema: Schema<ContentSource> = s.object<ContentSource>(
  {
    inline: s.optional(s.lazy(() => inlineMemoryContentSchema)),
  },
  { additionalProperties: s.json() },
);
