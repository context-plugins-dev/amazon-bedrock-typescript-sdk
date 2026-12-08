import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDescriptorSchema, type AgentDescriptor } from "./agent-descriptor.js";
import {
  relayConversationHistoryVariantSmgolqSchema,
  type RelayConversationHistoryVariantSmgolq,
} from "./relay-conversation-history-variant-smgolq.js";

export type AgentsAgentversionsAgentcollaboratorsRequest = {
  agentDescriptor: AgentDescriptor;
  /** A name for the collaborator. */
  collaboratorName: string;
  /** Instruction for the collaborator. */
  collaborationInstruction: string;
  /** A relay conversation history for the collaborator. */
  relayConversationHistory?: RelayConversationHistoryVariantSmgolq;
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsAgentcollaboratorsRequestSchema: Schema<AgentsAgentversionsAgentcollaboratorsRequest> =
  s.object<AgentsAgentversionsAgentcollaboratorsRequest>(
    {
      agentDescriptor: agentDescriptorSchema,
      collaboratorName: s.string(),
      collaborationInstruction: s.string(),
      relayConversationHistory: s.optional(s.lazy(() => relayConversationHistoryVariantSmgolqSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
