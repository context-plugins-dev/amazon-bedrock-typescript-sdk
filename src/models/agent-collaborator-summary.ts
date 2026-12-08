import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDescriptorSchema, type AgentDescriptor } from "./agent-descriptor.js";
import {
  relayConversationHistorySchema,
  type RelayConversationHistory,
} from "./relay-conversation-history.js";

export type AgentCollaboratorSummary = {
  /** The collaborator's agent ID. */
  agentId: string;
  /** The collaborator's agent version. */
  agentVersion: string;
  /** The collaborator's ID. */
  collaboratorId: string;
  agentDescriptor: AgentDescriptor;
  /** The collaborator's collaboration instruction. */
  collaborationInstruction: string;
  /** The collaborator's relay conversation history. */
  relayConversationHistory: RelayConversationHistory;
  /** The collaborator's name. */
  collaboratorName: string;
  /** When the collaborator was created. */
  createdAt: Date;
  /** When the collaborator was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorSummarySchema: Schema<AgentCollaboratorSummary> =
  s.object<AgentCollaboratorSummary>(
    {
      agentId: s.string(),
      agentVersion: s.string(),
      collaboratorId: s.string(),
      agentDescriptor: agentDescriptorSchema,
      collaborationInstruction: s.string(),
      relayConversationHistory: relayConversationHistorySchema,
      collaboratorName: s.string(),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
