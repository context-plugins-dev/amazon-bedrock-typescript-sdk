import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDescriptorSchema, type AgentDescriptor } from "./agent-descriptor.js";
import {
  relayConversationHistorySchema,
  type RelayConversationHistory,
} from "./relay-conversation-history.js";

export type AgentCollaborator = {
  /** The collaborator's agent ID. */
  agentId: string;
  /** The collaborator's agent version. */
  agentVersion: string;
  agentDescriptor: AgentDescriptor;
  /** The collaborator's collaborator ID. */
  collaboratorId: string;
  /** The collaborator's instructions. */
  collaborationInstruction: string;
  /** The collaborator's collaborator name. */
  collaboratorName: string;
  /** When the collaborator was created. */
  createdAt: Date;
  /** When the collaborator was updated. */
  lastUpdatedAt: Date;
  /** The collaborator's relay conversation history. */
  relayConversationHistory?: RelayConversationHistory;
  /** The collaborator's client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorSchema: Schema<AgentCollaborator> = s.object<AgentCollaborator>(
  {
    agentId: s.string(),
    agentVersion: s.string(),
    agentDescriptor: agentDescriptorSchema,
    collaboratorId: s.string(),
    collaborationInstruction: s.string(),
    collaboratorName: s.string(),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    relayConversationHistory: s.optional(s.lazy(() => relayConversationHistorySchema)),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
