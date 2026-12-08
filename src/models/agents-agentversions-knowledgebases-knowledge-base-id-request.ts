import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseStateVariantBwpziuSchema,
  type KnowledgeBaseStateVariantBwpziu,
} from "./knowledge-base-state-variant-bwpziu.js";

export type AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest = {
  /** Specifies a new description for the knowledge base associated with an agent. */
  description?: string;
  /**
   * Specifies whether the agent uses the knowledge base or not when sending an InvokeAgent request.
   */
  knowledgeBaseState?: KnowledgeBaseStateVariantBwpziu;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsKnowledgebasesKnowledgeBaseIdRequestSchema: Schema<AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest> =
  s.object<AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest>(
    {
      description: s.optional(s.string()),
      knowledgeBaseState: s.optional(s.lazy(() => knowledgeBaseStateVariantBwpziuSchema)),
    },
    { additionalProperties: s.json() },
  );
