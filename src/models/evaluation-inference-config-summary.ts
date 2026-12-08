import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationModelConfigSummarySchema,
  type EvaluationModelConfigSummary,
} from "./evaluation-model-config-summary.js";
import {
  evaluationRagConfigSummarySchema,
  type EvaluationRagConfigSummary,
} from "./evaluation-rag-config-summary.js";

export type EvaluationInferenceConfigSummary = {
  modelConfigSummary?: EvaluationModelConfigSummary;
  ragConfigSummary?: EvaluationRagConfigSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationInferenceConfigSummarySchema: Schema<EvaluationInferenceConfigSummary> =
  s.object<EvaluationInferenceConfigSummary>(
    {
      modelConfigSummary: s.optional(s.lazy(() => evaluationModelConfigSummarySchema)),
      ragConfigSummary: s.optional(s.lazy(() => evaluationRagConfigSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
