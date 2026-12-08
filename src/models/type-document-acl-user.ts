import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The membership type indicating the scope of the user entry. */
export const TypeDocumentAclUser = {
  KnowledgeBase: "KNOWLEDGE_BASE",
  DataSource: "DATA_SOURCE",
} as const;
export type TypeDocumentAclUser =
  | (typeof TypeDocumentAclUser)[keyof typeof TypeDocumentAclUser]
  | (string & {});

export const typeDocumentAclUserSchema: EnumSchema<TypeDocumentAclUser> =
  s.enumOf<TypeDocumentAclUser>(TypeDocumentAclUser);
