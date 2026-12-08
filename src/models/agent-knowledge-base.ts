import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knowledgeBaseStateSchema, type KnowledgeBaseState } from "./knowledge-base-state.js";

export type AgentKnowledgeBase = {
  /** The unique identifier of the agent with which the knowledge base is associated. */
  agentId: string;
  /** The version of the agent with which the knowledge base is associated. */
  agentVersion: string;
  /** The unique identifier of the association between the agent and the knowledge base. */
  knowledgeBaseId: string;
  /** The description of the association between the agent and the knowledge base. */
  description: string;
  /** The time at which the association between the agent and the knowledge base was created. */
  createdAt: Date;
  /**
   * The time at which the association between the agent and the knowledge base was last updated.
   */
  updatedAt: Date;
  /** Specifies whether to use the knowledge base or not when sending an InvokeAgent request. */
  knowledgeBaseState: KnowledgeBaseState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentKnowledgeBaseSchema: Schema<AgentKnowledgeBase> = s.object<AgentKnowledgeBase>(
  {
    agentId: s.string(),
    agentVersion: s.string(),
    knowledgeBaseId: s.string(),
    description: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    knowledgeBaseState: knowledgeBaseStateSchema,
  },
  { additionalProperties: s.json() },
);
