import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The membership type indicating the scope of the group entry. */
export const TypeDocumentAclGroup = {
  KnowledgeBase: "KNOWLEDGE_BASE",
  DataSource: "DATA_SOURCE",
} as const;
export type TypeDocumentAclGroup =
  | (typeof TypeDocumentAclGroup)[keyof typeof TypeDocumentAclGroup]
  | (string & {});

export const typeDocumentAclGroupSchema: EnumSchema<TypeDocumentAclGroup> =
  s.enumOf<TypeDocumentAclGroup>(TypeDocumentAclGroup);
