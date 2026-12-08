import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveSourceRetrieverSchema,
  type AgenticRetrieveSourceRetriever,
} from "./agentic-retrieve-source-retriever.js";
import { retrievalContentSchema, type RetrievalContent } from "./retrieval-content.js";

export type AgenticRetrieveResultItem = {
  content: RetrievalContent;
  /** Metadata associated with the retrieved item. */
  metadata?: Record<string, Record<string, unknown>>;
  sourceRetriever: AgenticRetrieveSourceRetriever;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveResultItemSchema: Schema<AgenticRetrieveResultItem> =
  s.object<AgenticRetrieveResultItem>(
    {
      content: retrievalContentSchema,
      metadata: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      sourceRetriever: agenticRetrieveSourceRetrieverSchema,
    },
    { additionalProperties: s.json() },
  );
