import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knowledgeBaseSummarySchema, type KnowledgeBaseSummary } from "./knowledge-base-summary.js";

export type ListKnowledgeBasesResponse = {
  /** A list of knowledge bases with information about each knowledge base. */
  knowledgeBaseSummaries: KnowledgeBaseSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKnowledgeBasesResponseSchema: Schema<ListKnowledgeBasesResponse> =
  s.object<ListKnowledgeBasesResponse>(
    {
      knowledgeBaseSummaries: s.array(s.lazy(() => knowledgeBaseSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
