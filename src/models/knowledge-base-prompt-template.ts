import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnowledgeBasePromptTemplate = {
  /** The text of the prompt template. */
  textPromptTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBasePromptTemplateSchema: Schema<KnowledgeBasePromptTemplate> =
  s.object<KnowledgeBasePromptTemplate>(
    {
      textPromptTemplate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
