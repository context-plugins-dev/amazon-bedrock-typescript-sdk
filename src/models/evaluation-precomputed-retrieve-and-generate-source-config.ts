import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationPrecomputedRetrieveAndGenerateSourceConfig = {
  /**
   * A label that identifies the RAG source used for a retrieve-and-generate Knowledge Base
   * evaluation job where you provide your own inference response data.
   */
  ragSourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationPrecomputedRetrieveAndGenerateSourceConfigSchema: Schema<EvaluationPrecomputedRetrieveAndGenerateSourceConfig> =
  s.object<EvaluationPrecomputedRetrieveAndGenerateSourceConfig>(
    {
      ragSourceIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
