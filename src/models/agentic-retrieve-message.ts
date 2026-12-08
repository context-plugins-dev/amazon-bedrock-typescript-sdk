import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMessageContentSchema,
  type AgenticRetrieveMessageContent,
} from "./agentic-retrieve-message-content.js";
import {
  roleAmazonBedrockOperationsApiSchema,
  type RoleAmazonBedrockOperationsApi,
} from "./role-amazon-bedrock-operations-api.js";

export type AgenticRetrieveMessage = {
  content: AgenticRetrieveMessageContent;
  /** The role of the message sender (e.g., user or assistant). */
  role: RoleAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMessageSchema: Schema<AgenticRetrieveMessage> = s.object<AgenticRetrieveMessage>(
  {
    content: agenticRetrieveMessageContentSchema,
    role: roleAmazonBedrockOperationsApiSchema,
  },
  { additionalProperties: s.json() },
);
