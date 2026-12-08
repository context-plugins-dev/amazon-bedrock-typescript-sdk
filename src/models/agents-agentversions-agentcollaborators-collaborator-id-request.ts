import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDescriptorSchema, type AgentDescriptor } from "./agent-descriptor.js";
import {
  relayConversationHistoryVariantSmgolqSchema,
  type RelayConversationHistoryVariantSmgolq,
} from "./relay-conversation-history-variant-smgolq.js";

export type AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest = {
  agentDescriptor: AgentDescriptor;
  /** The collaborator's name. */
  collaboratorName: string;
  /** Instruction for the collaborator. */
  collaborationInstruction: string;
  /** A relay conversation history for the collaborator. */
  relayConversationHistory?: RelayConversationHistoryVariantSmgolq;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsAgentcollaboratorsCollaboratorIdRequestSchema: Schema<AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest> =
  s.object<AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest>(
    {
      agentDescriptor: agentDescriptorSchema,
      collaboratorName: s.string(),
      collaborationInstruction: s.string(),
      relayConversationHistory: s.optional(s.lazy(() => relayConversationHistoryVariantSmgolqSchema)),
    },
    { additionalProperties: s.json() },
  );
