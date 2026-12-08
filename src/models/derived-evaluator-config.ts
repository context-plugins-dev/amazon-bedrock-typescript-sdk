import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlEvaluatorModelConfigSchema,
  type BedrockAgentcoreControlEvaluatorModelConfig,
} from "./bedrock-agentcore-control-evaluator-model-config.js";

export type DerivedEvaluatorConfig = {
  /**
   * The identifier of the base evaluator whose logic to run (a Builtin.* or ThirdParty.*
   * evaluator).
   */
  baseEvaluatorId: string;
  /** Exactly one member is set. */
  modelConfig: BedrockAgentcoreControlEvaluatorModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const derivedEvaluatorConfigSchema: Schema<DerivedEvaluatorConfig> = s.object<DerivedEvaluatorConfig>(
  {
    baseEvaluatorId: s.string(),
    modelConfig: bedrockAgentcoreControlEvaluatorModelConfigSchema,
  },
  { additionalProperties: s.json() },
);
