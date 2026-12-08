import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationPrecomputedRetrieveSourceConfig = {
  /**
   * A label that identifies the RAG source used for a retrieve-only Knowledge Base evaluation job
   * where you provide your own inference response data.
   */
  ragSourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationPrecomputedRetrieveSourceConfigSchema: Schema<EvaluationPrecomputedRetrieveSourceConfig> =
  s.object<EvaluationPrecomputedRetrieveSourceConfig>(
    {
      ragSourceIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
