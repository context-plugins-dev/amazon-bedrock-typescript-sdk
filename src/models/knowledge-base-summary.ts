import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusKnowledgeBaseSummarySchema,
  type StatusKnowledgeBaseSummary,
} from "./status-knowledge-base-summary.js";

export type KnowledgeBaseSummary = {
  /** The unique identifier of the knowledge base. */
  knowledgeBaseId: string;
  /** The name of the knowledge base. */
  name: string;
  /** The description of the knowledge base. */
  description?: string;
  /** The status of the knowledge base. */
  status: StatusKnowledgeBaseSummary;
  /** The time the knowledge base was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseSummarySchema: Schema<KnowledgeBaseSummary> = s.object<KnowledgeBaseSummary>(
  {
    knowledgeBaseId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: statusKnowledgeBaseSummarySchema,
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
