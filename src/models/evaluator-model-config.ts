import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockEvaluatorModelSchema, type BedrockEvaluatorModel } from "./bedrock-evaluator-model.js";

/** Exactly one member is set. */
export type EvaluatorModelConfig = {
  /**
   * The evaluator model used in knowledge base evaluation job or in model evaluation job that use a
   * model as judge. This model computes all evaluation related metrics.
   */
  bedrockEvaluatorModels?: BedrockEvaluatorModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorModelConfigSchema: Schema<EvaluatorModelConfig> = s.object<EvaluatorModelConfig>(
  {
    bedrockEvaluatorModels: s.optional(s.array(s.lazy(() => bedrockEvaluatorModelSchema))),
  },
  { additionalProperties: s.json() },
);
