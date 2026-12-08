import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SemanticOverrideConsolidationConfigurationInput = {
  /** The text to append to the prompt for semantic consolidation. */
  appendToPrompt: string;
  /** The model ID to use for semantic consolidation. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semanticOverrideConsolidationConfigurationInputSchema: Schema<SemanticOverrideConsolidationConfigurationInput> =
  s.object<SemanticOverrideConsolidationConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
