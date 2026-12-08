import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAclSchema, type DocumentAcl } from "./document-acl.js";

export type GetIngestedDocumentAclResponse = {
  documentAcl: DocumentAcl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestedDocumentAclResponseSchema: Schema<GetIngestedDocumentAclResponse> =
  s.object<GetIngestedDocumentAclResponse>(
    {
      documentAcl: documentAclSchema,
    },
    { additionalProperties: s.json() },
  );
