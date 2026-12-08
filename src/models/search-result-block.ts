import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationsConfigSchema, type CitationsConfig } from "./citations-config.js";
import {
  searchResultContentBlockSchema,
  type SearchResultContentBlock,
} from "./search-result-content-block.js";

export type SearchResultBlock = {
  /** The source URL or identifier for the content. */
  source: string;
  /** A descriptive title for the search result. */
  title: string;
  /** An array of search result content block. */
  content: SearchResultContentBlock[];
  citations?: CitationsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultBlockSchema: Schema<SearchResultBlock> = s.object<SearchResultBlock>(
  {
    source: s.string(),
    title: s.string(),
    content: s.array(s.lazy(() => searchResultContentBlockSchema)),
    citations: s.optional(s.lazy(() => citationsConfigSchema)),
  },
  { additionalProperties: s.json() },
);
