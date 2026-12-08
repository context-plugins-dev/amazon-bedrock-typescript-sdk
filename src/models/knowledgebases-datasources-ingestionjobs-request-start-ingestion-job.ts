import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A description of the data ingestion job. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesIngestionjobsRequestStartIngestionJobSchema: Schema<KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob> =
  s.object<KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob>(
    {
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
