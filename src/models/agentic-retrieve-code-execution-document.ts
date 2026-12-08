import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveSourceRetrieverSchema,
  type AgenticRetrieveSourceRetriever,
} from "./agentic-retrieve-source-retriever.js";

export type AgenticRetrieveCodeExecutionDocument = {
  /** The identifier of the document. */
  documentId?: string;
  sourceRetriever?: AgenticRetrieveSourceRetriever;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveCodeExecutionDocumentSchema: Schema<AgenticRetrieveCodeExecutionDocument> =
  s.object<AgenticRetrieveCodeExecutionDocument>(
    {
      documentId: s.optional(s.string()),
      sourceRetriever: s.optional(s.lazy(() => agenticRetrieveSourceRetrieverSchema)),
    },
    { additionalProperties: s.json() },
  );
