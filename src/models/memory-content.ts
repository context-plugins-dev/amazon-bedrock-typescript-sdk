import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MemoryContent = {
  /** The text content of the memory record. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryContentSchema: Schema<MemoryContent> = s.object<MemoryContent>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
