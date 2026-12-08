import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteKnowledgeBaseResponseSchema,
  type StatusDeleteKnowledgeBaseResponse,
} from "./status-delete-knowledge-base-response.js";

export type DeleteKnowledgeBaseResponse = {
  /** The unique identifier of the knowledge base that was deleted. */
  knowledgeBaseId: string;
  /** The status of the knowledge base and whether it has been successfully deleted. */
  status: StatusDeleteKnowledgeBaseResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKnowledgeBaseResponseSchema: Schema<DeleteKnowledgeBaseResponse> =
  s.object<DeleteKnowledgeBaseResponse>(
    {
      knowledgeBaseId: s.string(),
      status: statusDeleteKnowledgeBaseResponseSchema,
    },
    { additionalProperties: s.json() },
  );
