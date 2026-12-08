import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockEvaluatorModelConfigSchema,
  type BedrockEvaluatorModelConfig,
} from "./bedrock-evaluator-model-config.js";
import {
  openResponsesEvaluatorModelConfigSchema,
  type OpenResponsesEvaluatorModelConfig,
} from "./open-responses-evaluator-model-config.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlEvaluatorModelConfig = {
  bedrockEvaluatorModelConfig?: BedrockEvaluatorModelConfig;
  responsesEvaluatorModelConfig?: OpenResponsesEvaluatorModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlEvaluatorModelConfigSchema: Schema<BedrockAgentcoreControlEvaluatorModelConfig> =
  s.object<BedrockAgentcoreControlEvaluatorModelConfig>(
    {
      bedrockEvaluatorModelConfig: s.optional(s.lazy(() => bedrockEvaluatorModelConfigSchema)),
      responsesEvaluatorModelConfig: s.optional(s.lazy(() => openResponsesEvaluatorModelConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
