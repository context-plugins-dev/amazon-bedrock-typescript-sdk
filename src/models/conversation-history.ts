import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeMessageSchema,
  type BedrockAgentRuntimeMessage,
} from "./bedrock-agent-runtime-message.js";

export type ConversationHistory = {
  /** The conversation's messages. */
  messages?: BedrockAgentRuntimeMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationHistorySchema: Schema<ConversationHistory> = s.object<ConversationHistory>(
  {
    messages: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeMessageSchema))),
  },
  { additionalProperties: s.json() },
);
