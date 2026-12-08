import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailActionSchema, type GuardrailAction } from "./guardrail-action.js";
import {
  knowledgeBaseRetrievalResultSchema,
  type KnowledgeBaseRetrievalResult,
} from "./knowledge-base-retrieval-result.js";

export type RetrieveResponse = {
  /** A list of results from querying the knowledge base. */
  retrievalResults: KnowledgeBaseRetrievalResult[];
  /** Specifies if there is a guardrail intervention in the response. */
  guardrailAction?: GuardrailAction;
  /**
   * If there are more results than can fit in the response, the response returns a nextToken. Use
   * this token in the nextToken field of another request to retrieve the next batch of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveResponseSchema: Schema<RetrieveResponse> = s.object<RetrieveResponse>(
  {
    retrievalResults: s.array(s.lazy(() => knowledgeBaseRetrievalResultSchema)),
    guardrailAction: s.optional(s.lazy(() => guardrailActionSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
