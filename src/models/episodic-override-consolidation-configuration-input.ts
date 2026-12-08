import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpisodicOverrideConsolidationConfigurationInput = {
  /**
   * The text to append to the prompt for the consolidation step of the episodic memory strategy.
   */
  appendToPrompt: string;
  /** The model ID to use for the consolidation step of the episodic memory strategy. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicOverrideConsolidationConfigurationInputSchema: Schema<EpisodicOverrideConsolidationConfigurationInput> =
  s.object<EpisodicOverrideConsolidationConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
