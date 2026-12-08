import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputImageSchema, type InputImage } from "./input-image.js";
import { typeKnowledgeBaseQuerySchema, type TypeKnowledgeBaseQuery } from "./type-knowledge-base-query.js";

export type KnowledgeBaseQuery = {
  /** The type of query being performed. */
  type?: TypeKnowledgeBaseQuery;
  /** The text of the query made to the knowledge base. */
  text?: string;
  image?: InputImage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseQuerySchema: Schema<KnowledgeBaseQuery> = s.object<KnowledgeBaseQuery>(
  {
    type: s.optional(s.lazy(() => typeKnowledgeBaseQuerySchema)),
    text: s.optional(s.string()),
    image: s.optional(s.lazy(() => inputImageSchema)),
  },
  { additionalProperties: s.json() },
);
