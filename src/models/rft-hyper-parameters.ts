import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasoningEffortSchema, type ReasoningEffort } from "./reasoning-effort.js";

export type RftHyperParameters = {
  /**
   * Number of training epochs to run during reinforcement fine-tuning. Higher values may improve
   * performance but increase training time.
   */
  epochCount?: number;
  /**
   * Number of training samples processed in each batch during reinforcement fine-tuning (RFT)
   * training. Larger batches may improve training stability.
   */
  batchSize?: number;
  /**
   * Learning rate for the reinforcement fine-tuning. Controls how quickly the model adapts to
   * reward signals.
   */
  learningRate?: number;
  /**
   * Maximum length of input prompts during RFT training, measured in tokens. Longer prompts allow
   * more context but increase memory usage and training-time.
   */
  maxPromptLength?: number;
  /**
   * Number of response samples generated per prompt during RFT training. More samples provide
   * better reward signal estimation.
   */
  trainingSamplePerPrompt?: number;
  /**
   * Maximum number of tokens the model can generate in response to each prompt during RFT training.
   */
  inferenceMaxTokens?: number;
  /**
   * Level of reasoning effort applied during RFT training. Higher values may improve response
   * quality but increase training time.
   */
  reasoningEffort?: ReasoningEffort;
  /**
   * Interval between evaluation runs during RFT training, measured in training steps. More frequent
   * evaluation provides better monitoring.
   */
  evalInterval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rftHyperParametersSchema: Schema<RftHyperParameters> = s.object<RftHyperParameters>(
  {
    epochCount: s.optional(s.int()),
    batchSize: s.optional(s.int()),
    learningRate: s.optional(s.float64()),
    maxPromptLength: s.optional(s.int()),
    trainingSamplePerPrompt: s.optional(s.int()),
    inferenceMaxTokens: s.optional(s.int()),
    reasoningEffort: s.optional(s.lazy(() => reasoningEffortSchema)),
    evalInterval: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
