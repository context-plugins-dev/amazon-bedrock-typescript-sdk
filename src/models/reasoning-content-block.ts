import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasoningTextBlockSchema, type ReasoningTextBlock } from "./reasoning-text-block.js";

/** Exactly one member is set. */
export type ReasoningContentBlock = {
  reasoningText?: ReasoningTextBlock;
  /**
   * The content in the reasoning that was encrypted by the model provider for safety reasons. The
   * encryption doesn't affect the quality of responses.
   */
  redactedContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reasoningContentBlockSchema: Schema<ReasoningContentBlock> = s.object<ReasoningContentBlock>(
  {
    reasoningText: s.optional(s.lazy(() => reasoningTextBlockSchema)),
    redactedContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
