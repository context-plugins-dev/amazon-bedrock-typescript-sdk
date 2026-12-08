import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessReasoningContentBlockSchema,
  type HarnessReasoningContentBlock,
} from "./harness-reasoning-content-block.js";
import { harnessToolResultBlockSchema, type HarnessToolResultBlock } from "./harness-tool-result-block.js";
import { harnessToolUseBlockSchema, type HarnessToolUseBlock } from "./harness-tool-use-block.js";

/** Exactly one member is set. */
export type HarnessContentBlock = {
  /** Text content. */
  text?: string;
  toolUse?: HarnessToolUseBlock;
  toolResult?: HarnessToolResultBlock;
  /** Exactly one member is set. */
  reasoningContent?: HarnessReasoningContentBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockSchema: Schema<HarnessContentBlock> = s.object<HarnessContentBlock>(
  {
    text: s.optional(s.string()),
    toolUse: s.optional(s.lazy(() => harnessToolUseBlockSchema)),
    toolResult: s.optional(s.lazy(() => harnessToolResultBlockSchema)),
    reasoningContent: s.optional(s.lazy(() => harnessReasoningContentBlockSchema)),
  },
  { additionalProperties: s.json() },
);
