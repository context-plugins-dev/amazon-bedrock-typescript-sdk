import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnowledgeBaseLookupInput = {
  /** The query made to the knowledge base. */
  text?: string;
  /** The unique identifier of the knowledge base to look up. */
  knowledgeBaseId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseLookupInputSchema: Schema<KnowledgeBaseLookupInput> =
  s.object<KnowledgeBaseLookupInput>(
    {
      text: s.optional(s.string()),
      knowledgeBaseId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
