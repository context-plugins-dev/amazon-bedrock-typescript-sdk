import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchResultContentBlock = {
  /** The actual text content */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultContentBlockSchema: Schema<SearchResultContentBlock> =
  s.object<SearchResultContentBlock>(
    {
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );
