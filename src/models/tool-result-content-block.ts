import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentBlockSchema, type DocumentBlock } from "./document-block.js";
import { imageBlockSchema, type ImageBlock } from "./image-block.js";
import { searchResultBlockSchema, type SearchResultBlock } from "./search-result-block.js";
import { videoBlockSchema, type VideoBlock } from "./video-block.js";

/** Exactly one member is set. */
export type ToolResultContentBlock = {
  /** A tool result that is JSON format data. */
  json?: Record<string, unknown>;
  /** A tool result that is text. */
  text?: string;
  image?: ImageBlock;
  document?: DocumentBlock;
  video?: VideoBlock;
  searchResult?: SearchResultBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultContentBlockSchema: Schema<ToolResultContentBlock> = s.object<ToolResultContentBlock>(
  {
    json: s.optional(s.record(s.string(), s.unknown())),
    text: s.optional(s.string()),
    image: s.optional(s.lazy(() => imageBlockSchema)),
    document: s.optional(s.lazy(() => documentBlockSchema)),
    video: s.optional(s.lazy(() => videoBlockSchema)),
    searchResult: s.optional(s.lazy(() => searchResultBlockSchema)),
  },
  { additionalProperties: s.json() },
);
