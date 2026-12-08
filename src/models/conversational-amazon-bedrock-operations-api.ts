import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSchema, type Content } from "./content.js";
import { roleConversationalSchema, type RoleConversational } from "./role-conversational.js";

export type ConversationalAmazonBedrockOperationsApi = {
  /** Exactly one member is set. */
  content: Content;
  /** The role of the participant in the conversation (for example, "user" or "assistant"). */
  role: RoleConversational;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationalAmazonBedrockOperationsApiSchema: Schema<ConversationalAmazonBedrockOperationsApi> =
  s.object<ConversationalAmazonBedrockOperationsApi>(
    {
      content: contentSchema,
      role: roleConversationalSchema,
    },
    { additionalProperties: s.json() },
  );
