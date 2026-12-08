import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDocumentAclUserSchema, type TypeDocumentAclUser } from "./type-document-acl-user.js";

export type DocumentAclUser = {
  /** The identifier of the user. */
  id: string;
  /** The membership type indicating the scope of the user entry. */
  type: TypeDocumentAclUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAclUserSchema: Schema<DocumentAclUser> = s.object<DocumentAclUser>(
  {
    id: s.string(),
    type: typeDocumentAclUserSchema,
  },
  { additionalProperties: s.json() },
);
