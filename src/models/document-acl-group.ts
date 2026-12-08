import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDocumentAclGroupSchema, type TypeDocumentAclGroup } from "./type-document-acl-group.js";

export type DocumentAclGroup = {
  /** The identifier of the group. */
  id: string;
  /** The membership type indicating the scope of the group entry. */
  type: TypeDocumentAclGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAclGroupSchema: Schema<DocumentAclGroup> = s.object<DocumentAclGroup>(
  {
    id: s.string(),
    type: typeDocumentAclGroupSchema,
  },
  { additionalProperties: s.json() },
);
