import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptMetadataEntry = {
  /** The key of a metadata tag for a prompt variant. */
  key: string;
  /** The value of a metadata tag for a prompt variant. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptMetadataEntrySchema: Schema<PromptMetadataEntry> = s.object<PromptMetadataEntry>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
