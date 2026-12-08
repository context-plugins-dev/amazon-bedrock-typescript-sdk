import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserPreferenceConsolidationOverride = {
  /** The text to append to the prompt for user preference consolidation. */
  appendToPrompt: string;
  /** The model ID to use for user preference consolidation. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPreferenceConsolidationOverrideSchema: Schema<UserPreferenceConsolidationOverride> =
  s.object<UserPreferenceConsolidationOverride>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
