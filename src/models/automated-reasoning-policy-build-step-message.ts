import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";

export type AutomatedReasoningPolicyBuildStepMessage = {
  /** The content of the message, describing what occurred during the build step. */
  message: string;
  /** The type of message (e.g., INFO, WARNING, ERROR) indicating its severity and purpose. */
  messageType: MessageType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildStepMessageSchema: Schema<AutomatedReasoningPolicyBuildStepMessage> =
  s.object<AutomatedReasoningPolicyBuildStepMessage>(
    {
      message: s.string(),
      messageType: messageTypeSchema,
    },
    { additionalProperties: s.json() },
  );
