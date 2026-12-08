import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A relay conversation history for the collaborator. */
export const RelayConversationHistoryVariantSmgolq = {
  ToCollaborator: "TO_COLLABORATOR",
  Disabled: "DISABLED",
} as const;
export type RelayConversationHistoryVariantSmgolq =
  | (typeof RelayConversationHistoryVariantSmgolq)[keyof typeof RelayConversationHistoryVariantSmgolq]
  | (string & {});

export const relayConversationHistoryVariantSmgolqSchema: EnumSchema<RelayConversationHistoryVariantSmgolq> =
  s.enumOf<RelayConversationHistoryVariantSmgolq>(RelayConversationHistoryVariantSmgolq);
