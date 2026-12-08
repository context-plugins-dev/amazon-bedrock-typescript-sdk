import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knowledgeBaseSchema, type KnowledgeBase } from "./knowledge-base.js";

export type CreateKnowledgeBaseResponse = {
  knowledgeBase: KnowledgeBase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKnowledgeBaseResponseSchema: Schema<CreateKnowledgeBaseResponse> =
  s.object<CreateKnowledgeBaseResponse>(
    {
      knowledgeBase: knowledgeBaseSchema,
    },
    { additionalProperties: s.json() },
  );
