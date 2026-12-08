import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentTracesConfigSchema, type AgentTracesConfig } from "./agent-traces-config.js";
import {
  recommendationEvaluationConfigSchema,
  type RecommendationEvaluationConfig,
} from "./recommendation-evaluation-config.js";
import { systemPromptConfigSchema, type SystemPromptConfig } from "./system-prompt-config.js";

export type SystemPromptRecommendationConfig = {
  /** Exactly one member is set. */
  systemPrompt: SystemPromptConfig;
  /** Exactly one member is set. */
  agentTraces: AgentTracesConfig;
  evaluationConfig?: RecommendationEvaluationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemPromptRecommendationConfigSchema: Schema<SystemPromptRecommendationConfig> =
  s.object<SystemPromptRecommendationConfig>(
    {
      systemPrompt: systemPromptConfigSchema,
      agentTraces: agentTracesConfigSchema,
      evaluationConfig: s.optional(s.lazy(() => recommendationEvaluationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
