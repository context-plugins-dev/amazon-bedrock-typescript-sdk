import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The collaborator's relay conversation history. */
export const RelayConversationHistory = {
  ToCollaborator: "TO_COLLABORATOR",
  Disabled: "DISABLED",
} as const;
export type RelayConversationHistory =
  | (typeof RelayConversationHistory)[keyof typeof RelayConversationHistory]
  | (string & {});

export const relayConversationHistorySchema: EnumSchema<RelayConversationHistory> =
  s.enumOf<RelayConversationHistory>(RelayConversationHistory);
