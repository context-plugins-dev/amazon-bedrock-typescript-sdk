import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeReasoningTextBlock = {
  /**
   * Text describing the reasoning that the model used to return the content in the content block.
   */
  text: string;
  /**
   * A hash of all the messages in the conversation to ensure that the content in the reasoning text
   * block isn't tampered with. You must submit the signature in subsequent Converse requests, in
   * addition to the previous messages. If the previous messages are tampered with, the response
   * throws an error.
   */
  signature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeReasoningTextBlockSchema: Schema<BedrockAgentRuntimeReasoningTextBlock> =
  s.object<BedrockAgentRuntimeReasoningTextBlock>(
    {
      text: s.string(),
      signature: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
