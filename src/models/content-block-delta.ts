import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationsDeltaSchema, type CitationsDelta } from "./citations-delta.js";
import { imageBlockDeltaSchema, type ImageBlockDelta } from "./image-block-delta.js";
import {
  reasoningContentBlockDeltaSchema,
  type ReasoningContentBlockDelta,
} from "./reasoning-content-block-delta.js";
import { toolResultBlockDeltaSchema, type ToolResultBlockDelta } from "./tool-result-block-delta.js";
import { toolUseBlockDeltaSchema, type ToolUseBlockDelta } from "./tool-use-block-delta.js";

/** Exactly one member is set. */
export type ContentBlockDelta = {
  /** The content text. */
  text?: string;
  toolUse?: ToolUseBlockDelta;
  /** An incremental update that contains the results from a tool call. */
  toolResult?: ToolResultBlockDelta[];
  /** Exactly one member is set. */
  reasoningContent?: ReasoningContentBlockDelta;
  citation?: CitationsDelta;
  image?: ImageBlockDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockDeltaSchema: Schema<ContentBlockDelta> = s.object<ContentBlockDelta>(
  {
    text: s.optional(s.string()),
    toolUse: s.optional(s.lazy(() => toolUseBlockDeltaSchema)),
    toolResult: s.optional(s.array(s.lazy(() => toolResultBlockDeltaSchema))),
    reasoningContent: s.optional(s.lazy(() => reasoningContentBlockDeltaSchema)),
    citation: s.optional(s.lazy(() => citationsDeltaSchema)),
    image: s.optional(s.lazy(() => imageBlockDeltaSchema)),
  },
  { additionalProperties: s.json() },
);
