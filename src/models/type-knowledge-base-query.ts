import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of query being performed. */
export const TypeKnowledgeBaseQuery = {
  Text: "TEXT",
  Image: "IMAGE",
} as const;
export type TypeKnowledgeBaseQuery =
  | (typeof TypeKnowledgeBaseQuery)[keyof typeof TypeKnowledgeBaseQuery]
  | (string & {});

export const typeKnowledgeBaseQuerySchema: EnumSchema<TypeKnowledgeBaseQuery> =
  s.enumOf<TypeKnowledgeBaseQuery>(TypeKnowledgeBaseQuery);
