import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A relay conversation history for the inline collaborator agent. */
export const RelayConversationHistoryAmazonBedrockAgentsApi = {
  ToCollaborator: "TO_COLLABORATOR",
  Disabled: "DISABLED",
} as const;
export type RelayConversationHistoryAmazonBedrockAgentsApi =
  | (typeof RelayConversationHistoryAmazonBedrockAgentsApi)[keyof typeof RelayConversationHistoryAmazonBedrockAgentsApi]
  | (string & {});

export const relayConversationHistoryAmazonBedrockAgentsApiSchema: EnumSchema<RelayConversationHistoryAmazonBedrockAgentsApi> =
  s.enumOf<RelayConversationHistoryAmazonBedrockAgentsApi>(RelayConversationHistoryAmazonBedrockAgentsApi);
