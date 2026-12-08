import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationBedrockModelSchema, type EvaluationBedrockModel } from "./evaluation-bedrock-model.js";
import {
  evaluationPrecomputedInferenceSourceSchema,
  type EvaluationPrecomputedInferenceSource,
} from "./evaluation-precomputed-inference-source.js";

/** Exactly one member is set. */
export type EvaluationModelConfig = {
  bedrockModel?: EvaluationBedrockModel;
  precomputedInferenceSource?: EvaluationPrecomputedInferenceSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationModelConfigSchema: Schema<EvaluationModelConfig> = s.object<EvaluationModelConfig>(
  {
    bedrockModel: s.optional(s.lazy(() => evaluationBedrockModelSchema)),
    precomputedInferenceSource: s.optional(s.lazy(() => evaluationPrecomputedInferenceSourceSchema)),
  },
  { additionalProperties: s.json() },
);
