import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relayConversationHistoryAmazonBedrockAgentsApiSchema,
  type RelayConversationHistoryAmazonBedrockAgentsApi,
} from "./relay-conversation-history-amazon-bedrock-agents-api.js";

export type CollaboratorConfiguration = {
  /**
   * Name of the inline collaborator agent which must be the same name as specified for agentName.
   */
  collaboratorName: string;
  /**
   * Instructions that tell the inline collaborator agent what it should do and how it should
   * interact with users.
   */
  collaboratorInstruction: string;
  /** The Amazon Resource Name (ARN) of the inline collaborator agent. */
  agentAliasArn?: string;
  /** A relay conversation history for the inline collaborator agent. */
  relayConversationHistory?: RelayConversationHistoryAmazonBedrockAgentsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaboratorConfigurationSchema: Schema<CollaboratorConfiguration> =
  s.object<CollaboratorConfiguration>(
    {
      collaboratorName: s.string(),
      collaboratorInstruction: s.string(),
      agentAliasArn: s.optional(s.string()),
      relayConversationHistory: s.optional(
        s.lazy(() => relayConversationHistoryAmazonBedrockAgentsApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
