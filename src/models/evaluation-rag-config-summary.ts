import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationRagConfigSummary = {
  /**
   * The Amazon Resource Names (ARNs) of the Knowledge Base resources used for a Knowledge Base
   * evaluation job where Amazon Bedrock invokes the Knowledge Base for you.
   */
  bedrockKnowledgeBaseIdentifiers?: string[];
  /**
   * A label that identifies the RAG sources used for a Knowledge Base evaluation job where you
   * provide your own inference response data.
   */
  precomputedRagSourceIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationRagConfigSummarySchema: Schema<EvaluationRagConfigSummary> =
  s.object<EvaluationRagConfigSummary>(
    {
      bedrockKnowledgeBaseIdentifiers: s.optional(s.array(s.string())),
      precomputedRagSourceIdentifiers: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
