import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseStateVariantBwpziuSchema,
  type KnowledgeBaseStateVariantBwpziu,
} from "./knowledge-base-state-variant-bwpziu.js";

export type AgentKnowledgeBaseSummary = {
  /** The unique identifier of the knowledge base associated with an agent. */
  knowledgeBaseId: string;
  /** The description of the knowledge base associated with an agent. */
  description?: string;
  /**
   * Specifies whether the agent uses the knowledge base or not when sending an InvokeAgent request.
   */
  knowledgeBaseState: KnowledgeBaseStateVariantBwpziu;
  /** The time at which the knowledge base associated with an agent was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentKnowledgeBaseSummarySchema: Schema<AgentKnowledgeBaseSummary> =
  s.object<AgentKnowledgeBaseSummary>(
    {
      knowledgeBaseId: s.string(),
      description: s.optional(s.string()),
      knowledgeBaseState: knowledgeBaseStateVariantBwpziuSchema,
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
