import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest = {
  /** The unique identifier of the document to check access for. */
  documentId: string;
  userContext: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesCheckIngestedDocumentAclRequestSchema: Schema<KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest> =
  s.object<KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest>(
    {
      documentId: s.string(),
      userContext: userContextSchema,
    },
    { additionalProperties: s.json() },
  );
