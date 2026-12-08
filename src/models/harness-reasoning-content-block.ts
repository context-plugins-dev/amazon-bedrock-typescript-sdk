import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessReasoningTextBlockSchema,
  type HarnessReasoningTextBlock,
} from "./harness-reasoning-text-block.js";

/** Exactly one member is set. */
export type HarnessReasoningContentBlock = {
  reasoningText?: HarnessReasoningTextBlock;
  /** Redacted reasoning content. */
  redactedContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessReasoningContentBlockSchema: Schema<HarnessReasoningContentBlock> =
  s.object<HarnessReasoningContentBlock>(
    {
      reasoningText: s.optional(s.lazy(() => harnessReasoningTextBlockSchema)),
      redactedContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
