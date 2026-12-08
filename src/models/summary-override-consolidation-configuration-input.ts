import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SummaryOverrideConsolidationConfigurationInput = {
  /** The text to append to the prompt for summary consolidation. */
  appendToPrompt: string;
  /** The model ID to use for summary consolidation. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryOverrideConsolidationConfigurationInputSchema: Schema<SummaryOverrideConsolidationConfigurationInput> =
  s.object<SummaryOverrideConsolidationConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
