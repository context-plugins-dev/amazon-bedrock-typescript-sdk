import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentKnowledgeBaseSchema, type AgentKnowledgeBase } from "./agent-knowledge-base.js";

export type UpdateAgentKnowledgeBaseResponse = {
  agentKnowledgeBase: AgentKnowledgeBase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentKnowledgeBaseResponseSchema: Schema<UpdateAgentKnowledgeBaseResponse> =
  s.object<UpdateAgentKnowledgeBaseResponse>(
    {
      agentKnowledgeBase: agentKnowledgeBaseSchema,
    },
    { additionalProperties: s.json() },
  );
