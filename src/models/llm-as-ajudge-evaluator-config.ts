import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlEvaluatorModelConfigSchema,
  type BedrockAgentcoreControlEvaluatorModelConfig,
} from "./bedrock-agentcore-control-evaluator-model-config.js";
import { ratingScaleSchema, type RatingScale } from "./rating-scale.js";

export type LlmAsAJudgeEvaluatorConfig = {
  /**
   * The evaluation instructions that guide the language model in assessing agent performance,
   * including criteria and evaluation guidelines.
   */
  instructions: string;
  /** Exactly one member is set. */
  ratingScale: RatingScale;
  /** Exactly one member is set. */
  modelConfig: BedrockAgentcoreControlEvaluatorModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const llmAsAJudgeEvaluatorConfigSchema: Schema<LlmAsAJudgeEvaluatorConfig> =
  s.object<LlmAsAJudgeEvaluatorConfig>(
    {
      instructions: s.string(),
      ratingScale: ratingScaleSchema,
      modelConfig: bedrockAgentcoreControlEvaluatorModelConfigSchema,
    },
    { additionalProperties: s.json() },
  );
