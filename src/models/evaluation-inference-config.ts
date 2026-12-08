import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationModelConfigSchema, type EvaluationModelConfig } from "./evaluation-model-config.js";
import { ragConfigSchema, type RagConfig } from "./rag-config.js";

/** Exactly one member is set. */
export type EvaluationInferenceConfig = {
  /** Specifies the inference models. */
  models?: EvaluationModelConfig[];
  /**
   * Contains the configuration details of the inference for a knowledge base evaluation job,
   * including either the retrieval only configuration or the retrieval with response generation
   * configuration.
   */
  ragConfigs?: RagConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationInferenceConfigSchema: Schema<EvaluationInferenceConfig> =
  s.object<EvaluationInferenceConfig>(
    {
      models: s.optional(s.array(s.lazy(() => evaluationModelConfigSchema))),
      ragConfigs: s.optional(s.array(s.lazy(() => ragConfigSchema))),
    },
    { additionalProperties: s.json() },
  );
