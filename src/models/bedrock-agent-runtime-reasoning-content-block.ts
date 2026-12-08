import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeReasoningTextBlockSchema,
  type BedrockAgentRuntimeReasoningTextBlock,
} from "./bedrock-agent-runtime-reasoning-text-block.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeReasoningContentBlock = {
  reasoningText?: BedrockAgentRuntimeReasoningTextBlock;
  /**
   * The content in the reasoning that was encrypted by the model provider for trust and safety
   * reasons.
   */
  redactedContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeReasoningContentBlockSchema: Schema<BedrockAgentRuntimeReasoningContentBlock> =
  s.object<BedrockAgentRuntimeReasoningContentBlock>(
    {
      reasoningText: s.optional(s.lazy(() => bedrockAgentRuntimeReasoningTextBlockSchema)),
      redactedContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
