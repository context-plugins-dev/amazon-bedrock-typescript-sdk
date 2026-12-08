import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioBlockSchema, type AudioBlock } from "./audio-block.js";
import { cachePointBlockSchema, type CachePointBlock } from "./cache-point-block.js";
import { citationsContentBlockSchema, type CitationsContentBlock } from "./citations-content-block.js";
import { documentBlockSchema, type DocumentBlock } from "./document-block.js";
import {
  guardrailConverseContentBlockSchema,
  type GuardrailConverseContentBlock,
} from "./guardrail-converse-content-block.js";
import { imageBlockSchema, type ImageBlock } from "./image-block.js";
import { reasoningContentBlockSchema, type ReasoningContentBlock } from "./reasoning-content-block.js";
import { searchResultBlockSchema, type SearchResultBlock } from "./search-result-block.js";
import { toolAdditionBlockSchema, type ToolAdditionBlock } from "./tool-addition-block.js";
import { toolRemovalBlockSchema, type ToolRemovalBlock } from "./tool-removal-block.js";
import { toolResultBlockSchema, type ToolResultBlock } from "./tool-result-block.js";
import { toolUseBlockSchema, type ToolUseBlock } from "./tool-use-block.js";
import { videoBlockSchema, type VideoBlock } from "./video-block.js";

/** Exactly one member is set. */
export type ContentBlock = {
  /** Text to include in the message. */
  text?: string;
  image?: ImageBlock;
  document?: DocumentBlock;
  video?: VideoBlock;
  audio?: AudioBlock;
  toolUse?: ToolUseBlock;
  toolResult?: ToolResultBlock;
  /** Exactly one member is set. */
  guardContent?: GuardrailConverseContentBlock;
  cachePoint?: CachePointBlock;
  /** Exactly one member is set. */
  reasoningContent?: ReasoningContentBlock;
  citationsContent?: CitationsContentBlock;
  searchResult?: SearchResultBlock;
  toolAddition?: ToolAdditionBlock;
  toolRemoval?: ToolRemovalBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockSchema: Schema<ContentBlock> = s.object<ContentBlock>(
  {
    text: s.optional(s.string()),
    image: s.optional(s.lazy(() => imageBlockSchema)),
    document: s.optional(s.lazy(() => documentBlockSchema)),
    video: s.optional(s.lazy(() => videoBlockSchema)),
    audio: s.optional(s.lazy(() => audioBlockSchema)),
    toolUse: s.optional(s.lazy(() => toolUseBlockSchema)),
    toolResult: s.optional(s.lazy(() => toolResultBlockSchema)),
    guardContent: s.optional(s.lazy(() => guardrailConverseContentBlockSchema)),
    cachePoint: s.optional(s.lazy(() => cachePointBlockSchema)),
    reasoningContent: s.optional(s.lazy(() => reasoningContentBlockSchema)),
    citationsContent: s.optional(s.lazy(() => citationsContentBlockSchema)),
    searchResult: s.optional(s.lazy(() => searchResultBlockSchema)),
    toolAddition: s.optional(s.lazy(() => toolAdditionBlockSchema)),
    toolRemoval: s.optional(s.lazy(() => toolRemovalBlockSchema)),
  },
  { additionalProperties: s.json() },
);
