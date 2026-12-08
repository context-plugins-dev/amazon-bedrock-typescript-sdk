import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentKnowledgeBaseSchema, type AgentKnowledgeBase } from "./agent-knowledge-base.js";

export type GetAgentKnowledgeBaseResponse = {
  agentKnowledgeBase: AgentKnowledgeBase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentKnowledgeBaseResponseSchema: Schema<GetAgentKnowledgeBaseResponse> =
  s.object<GetAgentKnowledgeBaseResponse>(
    {
      agentKnowledgeBase: agentKnowledgeBaseSchema,
    },
    { additionalProperties: s.json() },
  );
