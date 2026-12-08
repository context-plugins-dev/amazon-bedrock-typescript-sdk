import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knowledgeBaseStateSchema, type KnowledgeBaseState } from "./knowledge-base-state.js";

export type AgentsAgentversionsKnowledgebasesRequest = {
  /** The unique identifier of the knowledge base to associate with the agent. */
  knowledgeBaseId: string;
  /** A description of what the agent should use the knowledge base for. */
  description: string;
  /** Specifies whether to use the knowledge base or not when sending an InvokeAgent request. */
  knowledgeBaseState?: KnowledgeBaseState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsKnowledgebasesRequestSchema: Schema<AgentsAgentversionsKnowledgebasesRequest> =
  s.object<AgentsAgentversionsKnowledgebasesRequest>(
    {
      knowledgeBaseId: s.string(),
      description: s.string(),
      knowledgeBaseState: s.optional(s.lazy(() => knowledgeBaseStateSchema)),
    },
    { additionalProperties: s.json() },
  );
