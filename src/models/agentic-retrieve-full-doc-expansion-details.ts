import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveSourceRetrieverSchema,
  type AgenticRetrieveSourceRetriever,
} from "./agentic-retrieve-source-retriever.js";

export type AgenticRetrieveFullDocExpansionDetails = {
  /** The identifier of the document to expand. */
  documentId?: string;
  sourceRetriever?: AgenticRetrieveSourceRetriever;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveFullDocExpansionDetailsSchema: Schema<AgenticRetrieveFullDocExpansionDetails> =
  s.object<AgenticRetrieveFullDocExpansionDetails>(
    {
      documentId: s.optional(s.string()),
      sourceRetriever: s.optional(s.lazy(() => agenticRetrieveSourceRetrieverSchema)),
    },
    { additionalProperties: s.json() },
  );
